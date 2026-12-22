import { Component, inject, signal, WritableSignal, } from "@angular/core";
import { email, form, FormField, FormRoot, minLength, required, validate } from "@angular/forms/signals";
import { RouterLink } from "@angular/router";
import { lastValueFrom } from "rxjs";
import { FormFieldValidate, FormFieldValidatePipe } from "@org/ui";
import { ICreateAccountDto } from "@org/contracts";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/util";

import { IRegisterForm } from "./feature-auth-register.type";
import { RegisterService } from "./feature-auth-register.service";

@Component({
    selector: "lib-feature-auth-register",
    templateUrl: "./feature-auth-register.html",
    styleUrl: "./feature-auth-register.css",
    imports: [
        RouterLink,
        FormRoot,
        FormField,
        FormFieldValidatePipe,
        FormFieldValidate
    ],
    providers: [
        RegisterService
    ]
})
export class FeatureAuthRegister {
    private readonly environmentConfig: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly registerService: RegisterService = inject(RegisterService);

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
                this.isLoading.set(true);

                try {
                    const params: ICreateAccountDto = {
                        fullName: field.fullName().value(),
                        email: field.email().value(),
                        password: field.password().value(),
                    };

                    const response = await lastValueFrom(this.registerService.register(params));

                    console.log(response);
                } catch (error) {
                    console.error(error);
                    // show error message here
                } finally {
                    this.isLoading.set(false);
                }
            },
        }
    });
    public readonly appName = signal(this.environmentConfig.appName).asReadonly();
    public readonly logoTitle = signal(this.environmentConfig.abbr).asReadonly();
    public readonly isLoading: WritableSignal<boolean> = signal(false);
}
