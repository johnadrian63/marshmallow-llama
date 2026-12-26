import { AuthenticationRegistry, JwtBearerProvider, JwtClaims } from "@nestjs/authentication";
import { Inject, Injectable } from "@nestjs/common";
import { User } from "../../database/user.schema.js";
import { UsersRepository } from "../users/users.repository.js";

@Injectable()
export class JwtAuth extends JwtBearerProvider<User> {
    constructor(
        @Inject(UsersRepository) private readonly usersRepository: UsersRepository,
        @Inject(AuthenticationRegistry) registry: AuthenticationRegistry
    ) {
        super({ realm: "mongodb-api" });

        registry.registerProvider(this);
    }

    protected override async validate({ sub }: JwtClaims): Promise<User | null> {
        return sub ? this.usersRepository.findById(sub) : null;
    }
}