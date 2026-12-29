import { ContextBuilderDataLoader } from "@org/shared/util";

export class LayoutBuilderStyleContextDataLoader extends ContextBuilderDataLoader<void> {
    public async load(): Promise<void> {
        return Promise.resolve();
    }
}
