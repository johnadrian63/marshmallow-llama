import { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function createDocument(app: INestApplication) {
    const config = new DocumentBuilder()
        .setTitle("Marshmallow Llama AI")
        .setDescription("Marshmallow Llama API Documentation")
        .setVersion("1.0")
        .addTag("documentation")
        .build();

    const documentaryFactory = () => SwaggerModule.createDocument(app, config);

    SwaggerModule.setup("documentation", app, documentaryFactory, {
        jsonDocumentUrl: "/api-json",
        useGlobalPrefix: false,
        customCssUrl: "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui.min.css",
        customJs: [
            "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui-bundle.min.js",
            "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui-standalone-preset.min.js",
        ],
    });
}