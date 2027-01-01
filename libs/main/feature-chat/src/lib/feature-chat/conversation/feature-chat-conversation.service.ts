import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/ng-common/util";
import { IConversationResponseDto, ICreateConversationDto } from "@org/shared/contracts";

@Injectable()
export class FeatureChatConversationService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly apiUrl = `${this.config.apiUrl}/api`;

    public createConversation(params: ICreateConversationDto): Observable<IConversationResponseDto> {
        return this.httpClient.post<IConversationResponseDto>(`${this.apiUrl}/conversation`, params, { withCredentials: true });
    }

    public getConversations(): Observable<IConversationResponseDto[]> {
        return this.httpClient.get<IConversationResponseDto[]>(`${this.apiUrl}/conversation`, { withCredentials: true });
    }

    public getConversation(conversationId: string): Observable<IConversationResponseDto> {
        return this.httpClient.get<IConversationResponseDto>(`${this.apiUrl}/conversation/${conversationId}`, { withCredentials: true });
    }
}
