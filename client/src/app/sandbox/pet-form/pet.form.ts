import { Component, inject, signal, WritableSignal } from "@angular/core";
import { NgClass } from "@angular/common";
import { form, FormField, FormRoot } from "@angular/forms/signals";
import { lastValueFrom } from "rxjs";

import { PetService } from "./pet.service";

@Component({
    selector: "app-pet-form",
    templateUrl: "./pet.form.html",
    imports: [FormField, FormRoot, NgClass],
})
export class PetForm {
    public readonly pet: WritableSignal<IPet> = signal<IPet>({
        name: "",
        species: "",
        age: null,
    });

    public readonly isLoading: WritableSignal<boolean> = signal(false);

    private readonly service = inject(PetService);

    public readonly petForm = form(this.pet, {
        submission: {
            action: async (field) => {
                this.isLoading.set(true);

                const response = lastValueFrom(this.service.postPet(field().value()));

                this.isLoading.set(false);
            }
        }
    });
}
