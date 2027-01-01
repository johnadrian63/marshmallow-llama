import { inject, Service, Signal, signal, WritableSignal } from "@angular/core";

import { IEnvironment } from "./environment.type";
import { ENVIRONMENT_TOKEN } from "./environment.token";

@Service()
export class MetadataService {
    private readonly env: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly _title: WritableSignal<string> = signal(this.env.appName);

    public readonly title: Signal<string> = this._title.asReadonly();
    public readonly appName: Signal<string> = signal(this.env.appName).asReadonly();
    public readonly abbr: Signal<string> = signal(this.env.abbr).asReadonly();
    public readonly year: Signal<number> = signal(new Date().getFullYear()).asReadonly();

    public setTitle(title: string): void {
        this._title.set(title);
    }
}