import { Injectable } from "@nestjs/common";
import { InjectDrizzle } from "@nestjs/drizzle";
import { eq } from "drizzle-orm";
import { NodePgDatabase } from "drizzle-orm/node-postgres";

import { type User } from "./user.js";
import { users } from "../database/schema.js";

const columns = { id: users.id, email: users.email, createdAt: users.createdAt };

@Injectable()
export class UsersRepository {
    constructor(
        @InjectDrizzle() private readonly db: NodePgDatabase
    ) { }

    public async create(email: string, passwordHash: string): Promise<User | null> {
        const [user] = await this.db.insert(users)
            .values({ email: normalize(email), passwordHash })
            .onConflictDoNothing({ target: users.email })
            .returning(columns);

        return user ?? null;
    }

    public async findById(id: string): Promise<User | null> {
        const [user] = await this.db.select(columns)
            .from(users)
            .where(eq(users.id, id));

        return user ?? null;
    }

    public async findCredentials(email: string): Promise<{ user: User, passwordHash: string; } | null> {
        const [row] = await this.db.select()
            .from(users)
            .where(eq(users.email, normalize(email)));

        if (!row) {
            return null;
        }

        const { passwordHash, ...user } = row;

        return { user, passwordHash };
    }

    public async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
        await this.db.update(users)
            .set({ passwordHash })
            .where(eq(users.id, id));
    }
}

const normalize = (email: string) => email.trim().normalize("NFC").toLowerCase();