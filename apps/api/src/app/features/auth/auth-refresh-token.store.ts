import { AuthenticationStorage, RefreshTokenRecord, RefreshTokenStore } from "@nestjs/authentication";
import { Inject, Injectable } from "@nestjs/common";
import { Model, QueryFilter } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";

import { RefreshTokens, RefreshTokensDocument } from "../../database/refresh.token.schema.js";

@Injectable()
export class AuthRefreshTokenStore implements RefreshTokenStore {
    constructor(
        @InjectModel(RefreshTokens.name) private readonly model: Model<RefreshTokensDocument>,
        @Inject(AuthenticationStorage) storage: AuthenticationStorage,
    ) {
        storage.registerSource({ refreshTokens: this });
    }

    public async getRefreshToken(id: string): Promise<RefreshTokenRecord | undefined> {
        const row = await this.model.findById(id).lean();

        if (!row) {
            return undefined;
        }

        const { revoked: _, usedAt, claims, _id, ...token } = row;

        return { ...token, id: _id.toString(), usedAt: usedAt ?? undefined, claims: claims ?? undefined, };
    }

    public async saveRefreshToken(record: RefreshTokenRecord): Promise<void> {
        const { id, ...rest } = record;

        await this.model.insertOne({ _id: id, ...rest });

        await this.model.deleteMany({ familyExpiresAt: { $lte: record.createdAt } });
    }

    public async markRefreshTokenUsed(id: string, at: Date): Promise<boolean> {
        const result = await this.model.updateOne({ _id: id, usedAt: null }, { $set: { usedAt: at } });

        return result.modifiedCount === 1;
    }

    public async revokeRefreshTokenFamily(familyId: string): Promise<void> {
        this.revokeRefreshTokens({ familyId });
    }

    public async isRefreshTokenFamilyRevoked(familyId: string): Promise<boolean> {
        const revoked = await this.model.exists({ familyId, revoked: true });

        return revoked !== null;
    }

    public async revokeUserRefreshTokens(userId: string): Promise<void> {
        this.revokeRefreshTokens({ userId });
    }

    private async revokeRefreshTokens(filter: QueryFilter<RefreshTokens>): Promise<void> {
        await this.model.updateMany(filter, { $set: { revoked: true } });
    }
}