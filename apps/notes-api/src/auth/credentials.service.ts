import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { PasswordHasher } from "@nestjs/authentication";

import { type User } from "../users/user.js";
import { UsersRepository } from "../users/users.repository.js";

@Injectable()
export class CredentialsService {
    constructor(
        @Inject(UsersRepository) private readonly usersRepository: UsersRepository,
        @Inject(PasswordHasher) private readonly passwordHasher: PasswordHasher,
    ) { }

    public async register(email: string, password: string): Promise<User> {
        const user = await this.usersRepository.create(email, await this.passwordHasher.hash(password));

        if (!user) {
            throw new ConflictException("Email already registered.");
        }

        return user;
    }

    public async verify(email: string, password: string): Promise<User | null> {
        const found = await this.usersRepository.findCredentials(email);
        const valid = await this.passwordHasher.verify(password, found?.passwordHash);

        if (!valid || !found) {
            return null;
        }

        if (this.passwordHasher.needsRehash(found.passwordHash)) {
            await this.usersRepository.updatePasswordHash(found.user.id, await this.passwordHasher.hash(password));
        }

        return found.user;
    }
}