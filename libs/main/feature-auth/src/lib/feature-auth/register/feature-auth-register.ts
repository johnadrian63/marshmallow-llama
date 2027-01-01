import { Component, inject, signal, WritableSignal, } from "@angular/core";
import { form, FormField, FormRoot } from "@angular/forms/signals";
import { Router, RouterLink } from "@angular/router";
import { lastValueFrom } from "rxjs";
import { ICreateAccountDto } from "@org/shared/contracts";
import { AuthenticationService } from "@org/shared/ng-common/authentication";
import { FormFieldValidate, FormFieldValidatePipe, ErrorMessage } from "@org/shared/ng-common/ui";
import { confirmPasswordValidator, emailValidator, passwordValidator, requiredValidator } from "@org/shared/ng-common/util";

import { FeatureAuth } from "../feature.auth";
import { IRegisterForm } from "./feature-auth-register.type";

@Component({
    selector: "lib-feature-auth-register",
    templateUrl: "./feature-auth-register.html",
    styleUrl: "./feature-auth-register.css",
    imports: [
        RouterLink,
        FormRoot,
        FormField,
        FormFieldValidatePipe,
        FormFieldValidate,
        ErrorMessage,
    ],
})
export class FeatureAuthRegister extends FeatureAuth {
    public readonly registerModel: WritableSignal<IRegisterForm> = signal<IRegisterForm>({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        terms: false
    });
    public readonly registerForm = form(this.registerModel, (schemaPath) => {
        requiredValidator(schemaPath.fullName, "Full name is required.");

        emailValidator(schemaPath.email);

        passwordValidator(schemaPath.password);

        confirmPasswordValidator(schemaPath.password, schemaPath.confirmPassword);

        requiredValidator(schemaPath.terms, "Please accept the terms and policies.");
    }, {
        submission: {
            action: async (field) => {
                try {
                    this.isLoading.set(true);
                    this.errorResponse.set(null);

                    const params: ICreateAccountDto = {
                        fullName: field.fullName().value(),
                        email: field.email().value(),
                        password: field.password().value(),
                    };

                    await lastValueFrom(this.authenticationService.register(params));

                    this.router.navigateByUrl("/chat");
                } catch (errorResponse: any) {
                    this.errorResponse.set(errorResponse);
                } finally {
                    this.isLoading.set(false);
                }
            },
        }
    });

    private readonly authenticationService: AuthenticationService = inject(AuthenticationService);
    private readonly router: Router = inject(Router);
}
