import { Component, inject, signal, WritableSignal, } from "@angular/core";
import { email, form, FormField, FormRoot, minLength, required, validate } from "@angular/forms/signals";
import { Router, RouterLink } from "@angular/router";
import { lastValueFrom } from "rxjs";
import { ICreateAccountDto } from "@org/shared/contracts";
import { FormFieldValidate, FormFieldValidatePipe, ErrorMessage } from "@org/shared/ng-common/ui";
import { AuthenticationService } from "@org/shared/ng-common/authentication";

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
        required(schemaPath.fullName, {
            message: "Fullname is required."
        });

        // email validation
        required(schemaPath.email, {
            message: "Email is required."
        });
        email(schemaPath.email, {
            message: "Enter a valid email address."
        });

        required(schemaPath.password, {
            message: "Password is required."
        });

        // password validation
        const PASSWORD_MIN_LENGTH = 8;

        minLength(schemaPath.password, PASSWORD_MIN_LENGTH, {
            message: `Password should not be less than ${PASSWORD_MIN_LENGTH} characters.`,
        });

        required(schemaPath.confirmPassword, {
            message: "Confirm password is required."
        });

        required(schemaPath.terms, {
            message: "Please accept the terms and policies."
        });

        validate(schemaPath.confirmPassword, ({ value, valueOf }) => {
            const confirmPassword = value();
            const password = valueOf(schemaPath.password);

            if (confirmPassword !== password) {
                return {
                    kind: "passwordMismatch",
                    message: "Passwords do not match."
                };
            }

            return null;
        });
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
