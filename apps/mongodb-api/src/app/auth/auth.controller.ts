import { Public, TokenService } from "@nestjs/authentication";
import { Body, Controller, HttpCode, Inject, Post, UnauthorizedException } from "@nestjs/common";

import { CredentialsService } from "./credentials.service.js";
import { type SignInDto, signInSchema, type SignUpDto, signUpSchema } from "./auth.schema.js";

@Public()
@Controller("auth")
export class AuthController {
    constructor(
        @Inject(CredentialsService) private readonly credentialsService: CredentialsService,
        @Inject(TokenService) private readonly tokenService: TokenService,
    ) { }

    @Post("sign-up")
    public async register(@Body({ schema: signUpSchema }) body: SignUpDto) {
        const user = await this.credentialsService.register(body.email, body.password);

        return this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });
    }

    @Post("token")
    @HttpCode(200)
    public async login(@Body({ schema: signInSchema }) body: SignInDto) {
        const user = await this.credentialsService.verify(body.email, body.password);

        if (!user) {
            throw new UnauthorizedException("Invalid email or password");
        }

        return this.tokenService.issue(user.id, { method: "password", claims: { amr: ["pwd"] } });
    }
}
