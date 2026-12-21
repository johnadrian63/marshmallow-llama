import { Component, inject, signal, WritableSignal } from "@angular/core";
import { NgClass } from "@angular/common";
import { form, FormField, FormRoot } from "@angular/forms/signals";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { lastValueFrom } from "rxjs";

import { PetService } from "./pet.service";

@Component({
    selector: "app-pet",
    templateUrl: "./pet.html",
    imports: [
        MatSnackBarModule,
        FormField,
        FormRoot,
        NgClass,
    ],
})
export class Pet {
    public readonly pet: WritableSignal<IPet> = signal<IPet>({
        name: "",
        species: "",
        age: null,
    });
    public readonly petForm = form(this.pet, {
        submission: {
            action: async (field) => {
                this.isLoading.set(true);

                const response = lastValueFrom(this.service.postPet(field().value()));

                this.isLoading.set(false);
                this.snackBar.open("Pet has been saved.", "Close", {
                    horizontalPosition: "right",
                    verticalPosition: "top",
                });

                this.petForm().reset();
            }
        }
    });
    public readonly isLoading: WritableSignal<boolean> = signal(false);

    private readonly service = inject(PetService);
    private readonly snackBar = inject(MatSnackBar);
}
