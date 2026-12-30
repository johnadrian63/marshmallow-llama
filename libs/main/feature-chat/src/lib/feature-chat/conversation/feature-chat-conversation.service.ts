import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ICreateConversationDto } from "@org/shared/contracts";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/ng-common/util";

@Injectable()
export class FeatureChatConversationService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly apiUrl = `${this.config.apiUrl}/api`;

    public createConversation(params: ICreateConversationDto): Observable<any> {
        return this.httpClient.post(`${this.apiUrl}/conversation`, params, { withCredentials: true });
    }

    public getConversations(): Observable<any> {
        return this.httpClient.get<any>(`${this.apiUrl}/conversation`, { withCredentials: true });
    }
}
