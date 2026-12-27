import { Public, TokenService } from "@nestjs/authentication";
import { hours, minutes, SkipThrottle, Throttle } from "@nestjs/throttler";
import { BadRequestException, Body, ConflictException, Controller, HttpCode, Inject, Post, UnauthorizedException } from "@nestjs/common";

import { CredentialsService } from "./credentials.service.js";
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
    @Post("sign-up")
    public async register(@Body({ schema: signUpSchema }) body: SignUpDto) {
        try {
            const user = await this.credentialsService.register(body.email, body.password);

            return this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });
        } catch (error: any) {
            if (error.code === 11000) {
                throw new ConflictException("Email already registered");
            }

            throw new BadRequestException();
        }
    }

    @Throttle({
        default: { limit: 30, ttl: minutes(15) },
        user: { limit: 5, ttl: minutes(15) }
    })
    @Post("token")
    @HttpCode(200)
    public async login(@Body({ schema: signInSchema }) body: SignInDto) {
        const user = await this.credentialsService.verify(body.email, body.password);

        if (!user) {
            throw new UnauthorizedException("Invalid email or password");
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
