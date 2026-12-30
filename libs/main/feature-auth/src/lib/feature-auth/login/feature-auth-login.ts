import { Component, inject, signal, WritableSignal } from "@angular/core";
import { form, required, FormRoot, FormField } from "@angular/forms/signals";
import { Router, RouterLink } from "@angular/router";
import { lastValueFrom } from "rxjs";
import { ILoginRequestDto } from "@org/shared/contracts";
import { AuthenticationService } from "@org/shared/ng-common/authentication";
import { FormFieldValidatePipe, ErrorMessage } from "@org/shared/ng-common/ui";

import { FeatureAuth } from "../feature.auth";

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
                        this.errorResponse.set(null);

                        await lastValueFrom(this.authenticationService.login(field().value()));

                        this.router.navigateByUrl("/chat");
                    } catch (errorResponse) {
                        console.log(errorResponse);
                        this.errorResponse.set(errorResponse);
                    } finally {
                        this.isLoading.set(false);
                    }
                }
            }
        });

    private readonly authenticationService: AuthenticationService = inject(AuthenticationService);
    private readonly router: Router = inject(Router);
}
