import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/ng-common/util";
import { ConversationMessageResponseDto, ConversationResponseDto, CreateConversationDto } from "@org/shared/contracts";

@Injectable()
export class FeatureChatConversationService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly apiUrl = `${this.config.apiUrl}/api`;

    public createConversation(params: CreateConversationDto): Observable<ConversationResponseDto> {
        return this.httpClient.post<ConversationResponseDto>(`${this.apiUrl}/conversation`, params, { withCredentials: true });
    }

    public getConversations(): Observable<ConversationResponseDto[]> {
        return this.httpClient.get<ConversationResponseDto[]>(`${this.apiUrl}/conversation`, { withCredentials: true });
    }

    public getConversation(conversationId: string): Observable<ConversationResponseDto> {
        return this.httpClient.get<ConversationResponseDto>(`${this.apiUrl}/conversation/${conversationId}`, { withCredentials: true });
    }

    public getConversationMessages(conversationId: string): Observable<ConversationMessageResponseDto[]> {
        return this.httpClient.get<ConversationMessageResponseDto[]>(`${this.apiUrl}/conversation/${conversationId}/messages`, { withCredentials: true });
    }
}
