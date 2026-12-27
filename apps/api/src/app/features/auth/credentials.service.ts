import { Inject, Injectable } from "@nestjs/common";
import { PasswordHasher } from "@nestjs/authentication";

import { TUser } from "../users/user.js";
import { UsersRepository } from "../users/users.repository.js";

@Injectable()
export class CredentialsService {
    constructor(
        @Inject(UsersRepository) private readonly usersRepository: UsersRepository,
        @Inject(PasswordHasher) private readonly passwordHasher: PasswordHasher,
    ) { }

    public async register(
        fullName: string,
        email: string,
        password: string
    ): Promise<TUser> {
        return await this.usersRepository.create(fullName, email, await this.passwordHasher.hash(password));
    }

    public async verify(email: string, password: string): Promise<TUser | null> {
        const found = await this.usersRepository.findCredentials(email);
        const valid = await this.passwordHasher.verify(password, found?.passwordHash);

        if (!valid || !found) {
            return null;
        }

        if (this.passwordHasher.needsRehash(password)) {
            await this.usersRepository.updatePasswordHash(found.user.id, await this.passwordHasher.hash(password));
        }

        return found.user;
    }
}