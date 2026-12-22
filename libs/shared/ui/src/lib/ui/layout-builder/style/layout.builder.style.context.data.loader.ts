import { ContextBuilderDataLoader } from "@org/util";

export class LayoutBuilderStyleContextDataLoader extends ContextBuilderDataLoader<void> {
    public async load(): Promise<void> {
        return Promise.resolve();
    }
}
