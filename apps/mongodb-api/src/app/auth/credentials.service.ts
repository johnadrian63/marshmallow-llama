import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { UsersRepository } from "../users/users.repository.js";
import { PasswordHasher } from "@nestjs/authentication";
import { UserDocument } from "../../database/user.schema.js";
import { User as TUser } from "../users/user.js";

@Injectable()
export class CredentialsService {
    constructor(
        @Inject(UsersRepository) private readonly usersRepository: UsersRepository,
        @Inject(PasswordHasher) private readonly passwordHasher: PasswordHasher,
    ) { }

    public async register(email: string, password: string): Promise<UserDocument> {
        const user = await this.usersRepository.create(email, await this.passwordHasher.hash(password));

        if (!user) {
            throw new ConflictException("Email already registered");
        }

        return user;
    }

    public async verify(email: string, password: string): Promise<TUser | null> {
        const found = await this.usersRepository.findCredentials(email);

        const valid = await this.passwordHasher.verify(password, found?.passwordHash);

        console.log(email, found)
        if (!valid || !found) {
            return null;
        }

        if (this.passwordHasher.needsRehash(password)) {
            await this.usersRepository.updatePasswordHash(found.user.id, await this.passwordHasher.hash(password));
        }

        return found.user;
    }
}