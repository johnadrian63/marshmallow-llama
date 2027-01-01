import { Component, inject, signal, WritableSignal } from "@angular/core";
import { form, FormRoot, FormField } from "@angular/forms/signals";
import { Router, RouterLink } from "@angular/router";
import { lastValueFrom } from "rxjs";
import { ILoginUserRequestDto } from "@org/shared/contracts";
import { AuthenticationService } from "@org/shared/ng-common/authentication";
import { FormFieldValidatePipe, ErrorMessage } from "@org/shared/ng-common/ui";
import { requiredValidator, VALIDATION_RULES } from "@org/shared/ng-common/util";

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
    public readonly loginModel: WritableSignal<ILoginUserRequestDto> = signal({
        email: "",
        password: "",
    });

    public readonly loginForm = form(this.loginModel,
        (schemaPath) => {
            requiredValidator(schemaPath.email, VALIDATION_RULES.email.required.message);

            requiredValidator(schemaPath.password, VALIDATION_RULES.password.required.message);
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
