import { Component, inject, signal, WritableSignal } from "@angular/core";
import { Router } from "@angular/router";
import { DatePipe } from "@angular/common";
import { form, FormField, FormRoot } from "@angular/forms/signals";
import { lastValueFrom } from "rxjs";
import { Avatar } from "@org/main/shared/ui";
import { AuthenticationService } from "@org/shared/ng-common/authentication";
import { IUpdateUserRequestDto, IUpdateUserPasswordRequestDto } from "@org/shared/contracts";
import { ModalBuilderHandlerService, FormFieldValidatePipe, ErrorModalService } from "@org/shared/ng-common/ui";
import { confirmPasswordValidator, currentPasswordValidator, passwordValidator } from "@org/shared/ng-common/util";

import { FeatureProfileService } from "./feature-profile.service";
import { FeatureProfileModalService } from "./feature-profile.modal.service";

interface IUpdatePassword extends IUpdateUserPasswordRequestDto {
    confirmPassword: string;
}

@Component({
    selector: "lib-feature-profile",
    templateUrl: "./feature-profile.html",
    styleUrl: "./feature-profile.css",
    imports: [
        DatePipe,
        FormRoot,
        FormField,
        FormFieldValidatePipe,
        Avatar,
    ],
    providers: [
        FeatureProfileService,
        ModalBuilderHandlerService,
        FeatureProfileModalService,
        ErrorModalService,
    ],
})
export class FeatureProfile {
    public readonly authenticationService = inject(AuthenticationService);
    public readonly isEditProfile: WritableSignal<boolean> = signal(false);
    public readonly isEditPassword: WritableSignal<boolean> = signal(false);
    public readonly signingOut: WritableSignal<boolean> = signal(false);
    public readonly isProfileUpdating: WritableSignal<boolean> = signal(false);
    public readonly isPasswordUpdating: WritableSignal<boolean> = signal(false);
    public readonly profileUpdateModel = signal<IUpdateUserRequestDto>({
        fullName: this.authenticationService.currentUser()?.fullName ?? ""
    });
    public readonly profileUpdateForm = form(this.profileUpdateModel, {
        submission: {
            action: async (field) => {
                try {
                    this.isProfileUpdating.set(true);

                    await lastValueFrom(this.featureProfileService.updateProfile(field().value()));

                    this.isEditProfile.set(false);
                } catch (error: unknown) {
                    this.errorModalService.render(error);
                } finally {
                    this.isProfileUpdating.set(false);
                }
            }
        }
    });
    public readonly passwordUpdateModel = signal<IUpdatePassword>({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });
    public readonly passwordUpdateForm = form(this.passwordUpdateModel, (schemaPath) => {
        currentPasswordValidator(schemaPath.currentPassword);

        passwordValidator(schemaPath.newPassword);

        confirmPasswordValidator(schemaPath.newPassword, schemaPath.confirmPassword);
    }, {
        submission: {
            action: async (field) => {
                try {
                    this.isPasswordUpdating.set(true);

                    const params: IUpdateUserPasswordRequestDto = {
                        currentPassword: field.currentPassword().value(),
                        newPassword: field.newPassword().value()
                    };

                    await lastValueFrom(this.featureProfileService.updatePassword(params));

                    this.isEditPassword.set(false);

                    this.router.navigateByUrl("/auth/login");
                } catch (error: unknown) {
                    this.errorModalService.render(error);
                } finally {
                    this.isPasswordUpdating.set(false);
                }
            }
        }
    });

    private readonly router = inject(Router);
    private readonly modalService = inject(FeatureProfileModalService);
    private readonly featureProfileService = inject(FeatureProfileService);
    private readonly errorModalService = inject(ErrorModalService);

    public open(): void {
        this.modalService.open();
    }

    public cancelEditProfile(): void {
        this.isEditProfile.set(false);

        this.profileUpdateModel.set({
            fullName: this.authenticationService.currentUser()?.fullName ?? ""
        });
    }

    public cancelEditPassword(): void {
        this.isEditPassword.set(false);

        this.passwordUpdateModel.set({
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        });
    }

    public async signOut(): Promise<void> {
        try {
            this.signingOut.set(true);

            await lastValueFrom(this.authenticationService.signOut());

            this.router.navigateByUrl("/auth/login");
        } catch (error: unknown) {
            this.errorModalService.render(error);
            this.signingOut.set(false);
        }
    }
}
