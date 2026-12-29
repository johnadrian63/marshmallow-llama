import { Injectable } from "@nestjs/common";
import { Mailable, MailRenderContext } from "@nestjs/mail";

@Injectable()
export class MyMailOrderConfirmationEmail implements Mailable<any> {
    public render(data: any, context: MailRenderContext) {
        return {
            subject: "Your orders",
            template: "order-confirmation",
        };
    }
}