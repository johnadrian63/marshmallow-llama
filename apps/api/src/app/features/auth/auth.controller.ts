import { Public, TokenService } from "@nestjs/authentication";
import { hours, minutes, SkipThrottle, Throttle } from "@nestjs/throttler";
import { BadRequestException, Body, ConflictException, Controller, HttpCode, Inject, Post, UnauthorizedException, UseFilters, UsePipes } from "@nestjs/common";

import { CredentialsService } from "./credentials.service.js";
import { DataValidationPipe } from "../shared/pipes/data.validation.pipe.js";
import { HttpExceptionFilter } from "../shared/exception/filters/http.exception.filter.js";
import { type RefreshTokenDto, refreshTokenSchema, type SignInDto, signInSchema, type SignUpDto, signUpSchema } from "./auth.schema.js";

@Public()
@Controller("auth")
export class AuthController {
    constructor(
        @Inject(CredentialsService) private readonly credentialsService: CredentialsService,
        @Inject(TokenService) private readonly tokenService: TokenService,
    ) { }

    @SkipThrottle({ account: true })
    @Throttle({ default: { limit: 10, ttl: hours(1) } })
    @UseFilters(HttpExceptionFilter)
    @Post("register")
    @UsePipes(new DataValidationPipe(signUpSchema))
    public async register(@Body() body: SignUpDto) {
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

    @Throttle({
        default: { limit: 30, ttl: minutes(15) },
        user: { limit: 5, ttl: minutes(15) }
    })
    @UseFilters(HttpExceptionFilter)
    @Post("login")
    @HttpCode(200)
    @UsePipes(new DataValidationPipe(signInSchema))
    public async login(@Body() body: SignInDto) {
        const user = await this.credentialsService.verify(body.email, body.password);

        if (!user) {
            throw new UnauthorizedException("INVALID_CREDENTIALS");
        }

        return this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });
    }

    @Post("token/refresh")
    @HttpCode(200)
    public async refresh(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto) {
        return await this.tokenService.refresh(body.refreshToken);
    }

    @Post("token/revoke")
    @HttpCode(204)
    public async revoke(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto) {
        await this.tokenService.revoke(body.refreshToken);
    }
}
