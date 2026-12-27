import { AuthenticationRegistry, JwtBearerProvider, JwtClaims } from "@nestjs/authentication";
import { Inject, Injectable } from "@nestjs/common";

import { TUser } from "../users/user.js";
import { UsersRepository } from "../users/users.repository.js";

@Injectable()
export class JwtAuth extends JwtBearerProvider<TUser> {
    constructor(
        @Inject(UsersRepository) private readonly usersRepository: UsersRepository,
        @Inject(AuthenticationRegistry) registry: AuthenticationRegistry,
    ) {
        super({ realm: "mongodb-api" });

        registry.registerProvider(this);
    }

    protected override async validate({ sub }: JwtClaims): Promise<TUser | null> {
        return sub ? this.usersRepository.findById(sub) : null;
    }
}