import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Observable } from "rxjs";
import { ListResponse } from "ollama";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/ng-common/util";

@Service()
export class FeatureChatAiService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly apiUrl = `${this.config.apiUrl}/api`;

    public getModels(): Observable<ListResponse> {
        return this.httpClient.get<ListResponse>(`${this.apiUrl}/ai/models`);
    }
}