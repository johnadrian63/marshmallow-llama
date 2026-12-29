import { inject, Service, signal, WritableSignal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { map, Observable } from "rxjs";
import { ENVIRONMENT_TOKEN, IEnvironment } from "@org/shared/util";
import { IIssuedTokensResponseDto, IRegisterRequestDto, ILoginRequestDto } from "@org/shared/contracts";

@Service()
export class AuthenticationService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    // private readonly apiUrl = `${this.config.apiUrl}/api/auth`;
    private readonly apiUrl = `/api/auth`;

    public readonly accessToken: WritableSignal<string> = signal("");

    public register(params: IRegisterRequestDto): Observable<IIssuedTokensResponseDto> {
        return this.httpClient.post<IIssuedTokensResponseDto>(`${this.apiUrl}/register`, params, { withCredentials: true });
    }

    public login(params: ILoginRequestDto): Observable<IIssuedTokensResponseDto> {
        return this.httpClient.post<IIssuedTokensResponseDto>(`${this.apiUrl}/login`, params, { withCredentials: true });
    }

    public refreshToken(): Observable<IIssuedTokensResponseDto> {
        return this.httpClient.post<IIssuedTokensResponseDto>(`${this.apiUrl}/token/refresh`, {}, { withCredentials: true })
            .pipe(
                map((response: IIssuedTokensResponseDto) => {
                    this.accessToken.set(response.accessToken);

                    return response;
                })
            );
    }
}