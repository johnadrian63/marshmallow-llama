import { IssuedTokens, Public, TokenPair, TokenService } from "@nestjs/authentication";
import { hours, minutes, SkipThrottle, Throttle } from "@nestjs/throttler";
import { ApiBody, ApiOkResponse } from "@nestjs/swagger";
import { BadRequestException, Body, ConflictException, Controller, Cookies, HttpCode, Inject, Post, Res, UnauthorizedException, UseFilters, UsePipes } from "@nestjs/common";
import type { Response } from "express";

import { CredentialsService } from "./credentials.service.js";
import { IssuedTokensResponseDto } from "./dto/issued-tokens-response.dto.js";
import { DataValidationPipe } from "../shared/pipes/data.validation.pipe.js";
import { LoginRequestDto, loginRequestSchema } from "./dto/login-request.dto.js";
import { refreshTokenSchema, RefreshTokenDto } from "./dto/refresh-token.dto.js";
import { RegisterRequestDto, registerRequestSchema } from "./dto/register-request.dto.js";
import { HttpExceptionFilter } from "../shared/exception/filters/http.exception.filter.js";

@Public()
@Controller("auth")
export class AuthController {
    constructor(
        @Inject(CredentialsService) private readonly credentialsService: CredentialsService,
        @Inject(TokenService) private readonly tokenService: TokenService,
    ) { }

    @Post("register")
    @ApiBody({ type: RegisterRequestDto })
    @ApiOkResponse({ type: IssuedTokensResponseDto })
    @SkipThrottle({ account: true })
    @Throttle({ default: { limit: 10, ttl: hours(1) } })
    @UseFilters(HttpExceptionFilter)
    public async register(
        @Body(new DataValidationPipe(registerRequestSchema)) body: RegisterRequestDto,
        @Res({ passthrough: true }) response: Response
    ): Promise<IssuedTokens> {
        try {
            const user = await this.credentialsService.register(body.fullName, body.email, body.password);
            const result = await this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });

            this.setRefreshToken(response, result.refreshToken);

            return result;
        } catch (errorResponse: any) {
            if (errorResponse.code === 11000) {
                throw new ConflictException("This email address is already registered.");
            }

            throw new BadRequestException("Invalid request. Please check your input.");
        }
    }

    @Post("login")
    @HttpCode(200)
    @ApiBody({ type: LoginRequestDto })
    @ApiOkResponse({ type: IssuedTokensResponseDto })
    @Throttle({
        default: { limit: 30, ttl: minutes(3) }, // original ttl is 15 minutes
        user: { limit: 5, ttl: minutes(3) }// original ttl is 15 minutes
    })
    @UseFilters(HttpExceptionFilter)
    public async login(
        @Body(new DataValidationPipe(loginRequestSchema)) body: LoginRequestDto,
        @Res({ passthrough: true }) response: Response
    ): Promise<IssuedTokens> {
        const user = await this.credentialsService.verify(body.email, body.password);

        if (!user) {
            throw new UnauthorizedException("Invalid email or password.");
        }

        const result = await this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });

        this.setRefreshToken(response, result.refreshToken);

        return result;
    }

    @Post("token/refresh")
    @HttpCode(200)
    @UseFilters(HttpExceptionFilter)
    public async refresh(
        @Res({ passthrough: true }) response: Response,
        @Cookies("refreshToken") refreshToken: string,
    ): Promise<TokenPair> {
        try {
            (new DataValidationPipe(refreshTokenSchema)).transform({ refreshToken });

            const result = await this.tokenService.refresh(refreshToken);

            this.setRefreshToken(response, result.refreshToken);

            return result;
        } catch (errorResponse: any) {
            if (errorResponse.response) {
                throw new BadRequestException(errorResponse.response);
            }

            // @FIXME Add handling for invalid refresh token
            throw new BadRequestException("Invalid request. Please check your input.");
        }
    }

    @Post("token/revoke")
    @HttpCode(204)
    @UsePipes(new DataValidationPipe(refreshTokenSchema))
    public async revoke(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto): Promise<void> {
        await this.tokenService.revoke(body.refreshToken);
    }

    private setRefreshToken(response: Response, refreshToken: string): void {
        response.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict", // this is supposed to be set to "strict" but change to "none" for production
            path: "/api/auth",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });
    }
}
