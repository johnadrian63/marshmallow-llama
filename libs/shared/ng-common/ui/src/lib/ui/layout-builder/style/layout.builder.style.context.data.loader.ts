import { ContextBuilderDataLoader } from "@org/shared/ng-common/util";

export class LayoutBuilderStyleContextDataLoader extends ContextBuilderDataLoader<void> {
    public async load(): Promise<void> {
        return Promise.resolve();
    }
}
