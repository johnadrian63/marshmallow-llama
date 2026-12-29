import { Controller, Inject, Post } from '@nestjs/common';
import { Mailer } from "@nestjs/mail";
import { MyMailOrderConfirmationEmail } from "./my-mail.order.service.js";

@Controller()
export class MyMailController {
    constructor(@Inject(Mailer) private readonly mailer: Mailer) { }

    @Post()
    public async sendEmail() {
        const result = await this.mailer.send(MyMailOrderConfirmationEmail, {
            to: { name: "John Adrian", address: "johnadriantan@gmail.com" },
        });

        return result;
    }
}
