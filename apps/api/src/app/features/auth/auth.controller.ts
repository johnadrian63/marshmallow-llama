import { IssuedTokens, Public, TokenPair, TokenService } from "@nestjs/authentication";
import { hours, minutes, SkipThrottle, Throttle } from "@nestjs/throttler";
import { BadRequestException, Body, ConflictException, Controller, HttpCode, Inject, Post, UnauthorizedException, UseFilters, UsePipes } from "@nestjs/common";
import { ApiBody, ApiOkResponse } from "@nestjs/swagger";

import { CredentialsService } from "./credentials.service.js";
import { IssuedTokensResponseDto } from "./issued-tokens-response.dto.js";
import { DataValidationPipe } from "../shared/pipes/data.validation.pipe.js";
import { HttpExceptionFilter } from "../shared/exception/filters/http.exception.filter.js";
import { type RefreshTokenDto, refreshTokenSchema, LoginRequestDto, loginRequestSchema, RegisterRequestDto, registerRequestSchema } from "./auth.schema.js";

@Public()
@Controller("auth")
export class AuthController {
    constructor(
        @Inject(CredentialsService) private readonly credentialsService: CredentialsService,
        @Inject(TokenService) private readonly tokenService: TokenService,
    ) { }

    @ApiBody({ type: RegisterRequestDto })
    @ApiOkResponse({ type: IssuedTokensResponseDto })
    @SkipThrottle({ account: true })
    @Throttle({ default: { limit: 10, ttl: hours(1) } })
    @UseFilters(HttpExceptionFilter)
    @Post("register")
    @UsePipes(new DataValidationPipe(registerRequestSchema))
    public async register(@Body({ schema: registerRequestSchema }) body: RegisterRequestDto): Promise<IssuedTokens> {
        try {
            const user = await this.credentialsService.register(body.fullName, body.email, body.password);

            return this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });
        } catch (error: any) {
            if (error.code === 11000) {
                throw new ConflictException("EMAIL_ALREADY_REGISTERED");
            }

            throw new BadRequestException();
        }
    }

    @ApiBody({ type: LoginRequestDto })
    @ApiOkResponse({ type: IssuedTokensResponseDto })
    @Throttle({
        default: { limit: 30, ttl: minutes(15) },
        user: { limit: 5, ttl: minutes(15) }
    })
    @UseFilters(HttpExceptionFilter)
    @Post("login")
    @HttpCode(200)
    @UsePipes(new DataValidationPipe(loginRequestSchema))
    public async login(@Body() body: LoginRequestDto): Promise<IssuedTokens> {
        const user = await this.credentialsService.verify(body.email, body.password);

        if (!user) {
            throw new UnauthorizedException("INVALID_CREDENTIALS");
        }

        return this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });
    }

    @Post("token/refresh")
    @HttpCode(200)
    public async refresh(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto): Promise<TokenPair> {
        return await this.tokenService.refresh(body.refreshToken);
    }

    @Post("token/revoke")
    @HttpCode(204)
    public async revoke(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto): Promise<void> {
        await this.tokenService.revoke(body.refreshToken);
    }
}
