import { Inject, Injectable } from "@nestjs/common";
import { InjectDrizzle } from "@nestjs/drizzle";
import { HealthIndicatorService } from "@nestjs/terminus";
import { NodePgDatabase } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";

@Injectable()
export class DatabaseHealthIndicator {
    constructor(
        @Inject(HealthIndicatorService) private readonly healthIndicatorService: HealthIndicatorService,
        @InjectDrizzle() private readonly db: NodePgDatabase,
    ) { }

    public isHealthy(key: string) {
        return this.healthIndicatorService.check(key)
            .attempt(async () => {
                await this.db.execute(sql`select 1`);
            })
            .withTimeout("1s");
    }
}