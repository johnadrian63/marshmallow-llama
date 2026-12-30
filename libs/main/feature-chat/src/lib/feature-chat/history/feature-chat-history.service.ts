import { HttpClient } from "@angular/common/http";
import { inject, Injectable, ResourceRef } from "@angular/core";
import { rxResource } from "@angular/core/rxjs-interop";
import { IEnvironment, ENVIRONMENT_TOKEN, DataCollatorService } from "@org/shared/ng-common/util";

@Injectable()
export class FeatureChatHistoryService extends DataCollatorService<any | undefined> {
    protected override resource: ResourceRef<any | undefined> = rxResource({
        params: () => {
            const limit = 10;
            const skip = 1;

            const filter = {
                skip,
                limit,
            };

            return filter;
        },
        stream: ({ params }) => this.httpClient.get(`${this.apiUrl}/conversation`),
    });

    public override reset(): void {
        // do nothing
    }
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly apiUrl = `${this.config.apiUrl}/api`;

    // public getConversations(): Observable<any> {
    //     return this.httpClient.get<any>(`${this.apiUrl}/conversation`, { withCredentials: true });
    // }
}
