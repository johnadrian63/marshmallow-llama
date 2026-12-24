import { Module } from "@nestjs/common";
import { join } from "node:path";
import { FileMailTransport, FileTemplateEngine, MailModule } from "@nestjs/mail";

import { MyMailController } from "./my.mail.controller.js";
import { MyMailOrderConfirmationEmail } from "./my-mail.order.service.js";

console.log(import.meta.dirname);
@Module({
    imports: [
        MailModule.forRoot({
            transport: new FileMailTransport({ directory: "var/mail" }),
            templates: new FileTemplateEngine({
                dir: join(import.meta.dirname, "mail/templates"),
                layout: "layout",
                cache: false
            }),
            from: "johnadriantan@gmail.com"
        }),
    ],
    controllers: [
        MyMailController
    ],
    providers: [
        MyMailOrderConfirmationEmail
    ],
})
export class MyMailModule { }
