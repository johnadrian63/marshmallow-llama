import { Component, inject, signal, WritableSignal } from "@angular/core";
import { form, required, FormRoot, FormField } from "@angular/forms/signals";
import { RouterLink } from "@angular/router";
import { lastValueFrom } from "rxjs";
import { ILoginRequestDto } from "@org/shared/contracts";
import { FormFieldValidatePipe, ErrorMessage } from "@org/shared/ui";

import { FeatureAuth } from "../feature.auth";
import { LoginService } from "./feature-auth-login.service";

@Component({
    selector: "lib-feature-auth-login",
    templateUrl: "./feature-auth-login.html",
    styleUrl: "./feature-auth-login.css",
    imports: [
        RouterLink,
        FormRoot,
        FormField,
        FormFieldValidatePipe,
        ErrorMessage
    ],
    providers: [
        LoginService
    ]
})
export class FeatureAuthLogin extends FeatureAuth {
    public readonly loginModel: WritableSignal<ILoginRequestDto> = signal({
        email: "",
        password: "",
    });

    public readonly loginForm = form(this.loginModel,
        (schemaPath) => {
            required(schemaPath.email, {
                message: "Please enter your email"
            });

            required(schemaPath.password, {
                message: "Please enter your password"
            });
        },
        {
            submission: {
                action: async (field) => {
                    try {
                        this.isLoading.set(true);
                        const result = await lastValueFrom(this.loginService.login(field().value()));

                        console.log(result);
                    } catch (errorResponse) {
                        console.log(errorResponse);
                    } finally {
                        this.isLoading.set(false);
                    }
                }
            }
        });

    private readonly loginService: LoginService = inject(LoginService);
}
