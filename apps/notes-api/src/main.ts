import { Logger, ConsoleLogger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { ConfigService } from "@nestjs/config";
import { NodeAdapter, type NestNodeApplication } from "@nestjs/platform-node";

import { type Env } from "./config.js";
import { AppModule, ObserveInstrument } from "./app/app.module.js";

async function bootstrap() {
    const production = process.env.NODE_ENV === "production";
    const app = await NestFactory.create<NestNodeApplication>(AppModule, new NodeAdapter(), {
        instrument: ObserveInstrument,
        logger: new ConsoleLogger({
            json: production,
            redact: ["password", "authorization", "accessToken", "refreshToken"]
        }),
    });

    const globalPrefix = "api";

    app.setGlobalPrefix(globalPrefix);
    app.useSecurityHeaders();
    app.enableShutdownHooks();

    const port = process.env.PORT || 3000;
    const config = app.get<ConfigService<Env, true>>(ConfigService);

    app.enableCors({
        origin: config.get("CORS_ORIGINS", { infer: true })
    });
    await app.listen(config.get("PORT", { infer: true }));

    // Set when Nx waits for this server to be ready
    if (process.env.NX_READY_SIGNAL_SOCKET) {
        try {
            // Function keeps TypeScript and bundlers from rewriting or bundling the import
            const load = new Function("s", "return import(s)") as (
                s: string,
            ) => Promise<{ emitReadySignal(server: unknown): boolean; }>;
            (await load("@nx/js/ready-signal")).emitReadySignal(
                app.getHttpServer(),
            );
        } catch {
            // @nx/js isn't installed
        }
    }
    Logger.log(
        `🚀 Application is running on: http://localhost:${port}/${globalPrefix}`,
    );
}

bootstrap();
