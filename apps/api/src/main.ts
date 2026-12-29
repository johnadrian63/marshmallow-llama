import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { ConfigService } from "@nestjs/config";
import { NestNodeApplication, NodeAdapter } from "@nestjs/platform-node";

import { Env } from "./config.js";
import { AppModule } from "./app/app.module.js";
import { createDocument } from "./scripts/document-generator.js";

async function bootstrap() {
    const app = await NestFactory.create<NestNodeApplication>(AppModule, new NodeAdapter());
    const globalPrefix = "api";

    const config = app.get<ConfigService<Env, true>>(ConfigService);
    const corsOrigin = config.get("CORS_ORIGIN", { infer: true });

    app.setGlobalPrefix(globalPrefix);
    app.enableCors({
        origin: corsOrigin,
        credentials: true,
    });

    const port = process.env.PORT || 3000;

    createDocument(app);

    await app.listen(port);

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
