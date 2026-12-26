/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { ConfigService } from "@nestjs/config";
import { NodeAdapter, type NestNodeApplication } from "@nestjs/platform-node";

import { type Env } from "./config.js";
import { AppModule, ObserveInstrument } from "./app/app.module.js";

async function bootstrap() {
    const app = await NestFactory.create<NestNodeApplication>(AppModule, new NodeAdapter(), {
        instrument: ObserveInstrument
    });

    const globalPrefix = "api";

    app.setGlobalPrefix(globalPrefix);
    app.enableShutdownHooks();

    const port = process.env.PORT || 3000;
    const config = app.get<ConfigService<Env, true>>(ConfigService);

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
