import { Component, inject, signal, WritableSignal } from "@angular/core";
import { Router } from "@angular/router";
import { lastValueFrom } from "rxjs";
import { form, FormField, FormRoot } from "@angular/forms/signals";
import { IUserUpdateRequestDto } from "@org/shared/contracts";
import { ModalBuilderHandlerService } from "@org/shared/ng-common/ui";
import { AuthenticationService } from "@org/shared/ng-common/authentication";

import { FeatureProfileService } from "./feature-profile.service";
import { FeatureProfileModalService } from "./feature-profile.modal.service";

@Component({
    selector: "lib-feature-profile",
    templateUrl: "./feature-profile.html",
    styleUrl: "./feature-profile.css",
    imports: [
        FormRoot,
        FormField,
    ],
    providers: [
        FeatureProfileService,
        ModalBuilderHandlerService,
        FeatureProfileModalService
    ],
})
export class FeatureProfile {
    public readonly authenticationService = inject(AuthenticationService);
    public readonly isEditProfile: WritableSignal<boolean> = signal(false);
    public readonly isEditPassword: WritableSignal<boolean> = signal(false);
    public readonly signingOut: WritableSignal<boolean> = signal(false);
    public readonly isProfileSaving: WritableSignal<boolean> = signal(false);
    public readonly profileModel = signal<IUserUpdateRequestDto>({
        fullName: this.authenticationService.currentUser()?.fullName ?? ""
    });
    public readonly profileForm = form(this.profileModel, {
        submission: {
            action: async (field) => {
                try {
                    this.isProfileSaving.set(true);

                    await lastValueFrom(this.featureProfileService.updateProfile(field().value()));
                } catch (error) {

                } finally {
                    this.isProfileSaving.set(false);
                    this.isEditProfile.set(false);
                }
            }
        }
    });

    private readonly router = inject(Router);
    private readonly modalService = inject(FeatureProfileModalService);
    private readonly featureProfileService = inject(FeatureProfileService);

    public open(): void {
        this.modalService.open();
    }

    public cancelEditProfile(): void {
        this.isEditProfile.set(false);

        this.profileModel.set({
            fullName: this.authenticationService.currentUser()?.fullName ?? ""
        });
    }

    public async signOut(): Promise<void> {
        try {
            this.signingOut.set(true);

            await lastValueFrom(this.authenticationService.signOut());

            this.router.navigateByUrl("/auth/login");
        } catch (error) {
            this.signingOut.set(false);
        }
    }
}
