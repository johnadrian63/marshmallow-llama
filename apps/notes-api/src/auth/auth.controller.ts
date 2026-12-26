import { Public, TokenService } from "@nestjs/authentication";
import { Body, Controller, HttpCode, Inject, Post, UnauthorizedException } from "@nestjs/common";

import { CredentialsService } from "./credentials.service.js";
import { type RefreshTokenDto, type SignInDto, type SignUpDto, refreshTokenSchema, signInSchema, signUpSchema } from "./auth.schema.js";

@Public()
@Controller("auth")
export class AuthController {
    constructor(
        @Inject(CredentialsService) private readonly credentialsService: CredentialsService,
        @Inject(TokenService) private readonly tokenService: TokenService
    ) { }

    @Post("sign-up")
    public async signUp(@Body({ schema: signUpSchema }) body: SignUpDto) {
        const user = await this.credentialsService.register(body.email, body.password);

        return this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });
    }

    @Post("token")
    @HttpCode(200)
    public async token(@Body({ schema: signInSchema }) body: SignInDto) {
        const user = await this.credentialsService.verify(body.email, body.password);

        if (!user) {
            throw new UnauthorizedException("Invalid email or password.");
        }

        return this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });
    }

    @Post("token/refresh")
    @HttpCode(200)
    public async refresh(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto) {
        return this.tokenService.refresh(body.refreshToken);
    }

    @Post("token/revoke")
    @HttpCode(204)
    public async revoke(@Body({ schema: refreshTokenSchema }) body: RefreshTokenDto) {
        await this.tokenService.revoke(body.refreshToken);
    }
}
