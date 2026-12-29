import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ENVIRONMENT_TOKEN, IEnvironment } from "@org/shared/util";
import { IIssuedTokensResponseDto, IRegisterRequestDto } from "@org/shared/contracts";

@Injectable()
export class RegisterService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly apiUrl = `${this.config.apiUrl}/api/auth`;

    public register(params: IRegisterRequestDto): Observable<IIssuedTokensResponseDto> {
        return this.httpClient.post<IIssuedTokensResponseDto>(`${this.apiUrl}/register`, params, { withCredentials: true });
    }
}