import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/util";

@Injectable()
export class FeatureChatListService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly apiUrl = `${this.config.apiUrl}/api`;

    public getConversations(): Observable<any> {
        return this.httpClient.get<any>(`${this.apiUrl}/conversation`, { withCredentials: true });
    }
}
