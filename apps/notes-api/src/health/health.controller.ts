import { Controller, Get, Inject } from "@nestjs/common";
import { HealthCheck, HealthCheckService } from "@nestjs/terminus";

import { DatabaseHealthIndicator } from "./database.health.js";
import { Public } from "@nestjs/authentication";

@Public()
@Controller("health")
export class HealthController {
    constructor(
        @Inject(HealthCheckService) private readonly health: HealthCheckService,
        @Inject(DatabaseHealthIndicator) private readonly database: DatabaseHealthIndicator,
    ) { }

    @Get("live")
    @HealthCheck()
    public live() {
        return this.health.check([]);
    }

    @Get("ready")
    @HealthCheck()
    public ready() {
        return this.health.check([() => this.database.isHealthy("database")]);
    }
}