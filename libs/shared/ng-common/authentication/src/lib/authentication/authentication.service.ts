import { inject, Service, signal, WritableSignal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { finalize, map, Observable } from "rxjs";
import { ENVIRONMENT_TOKEN, IEnvironment } from "@org/shared/ng-common/util";
import { IssuedTokensResponseDto, CreateUserRequestDto, LoginUserRequestDto, UserResponseDto } from "@org/shared/contracts";

@Service()
export class AuthenticationService {
    public readonly accessToken: WritableSignal<string> = signal("");
    public readonly currentUser: WritableSignal<UserResponseDto | null> = signal(null);

    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly apiUrl = `${this.config.apiUrl}/api/auth`;

    public register(params: CreateUserRequestDto): Observable<IssuedTokensResponseDto> {
        return this.httpClient.post<IssuedTokensResponseDto>(`${this.apiUrl}/register`, params, { withCredentials: true });
    }

    public login(params: LoginUserRequestDto): Observable<IssuedTokensResponseDto> {
        return this.httpClient.post<IssuedTokensResponseDto>(`${this.apiUrl}/login`, params, { withCredentials: true });
    }

    public loadCurrentUser(): Observable<UserResponseDto> {
        return this.httpClient.get<UserResponseDto>(`${this.config.apiUrl}/api/users/me`, { withCredentials: true })
            .pipe(
                map((user: UserResponseDto) => {
                    this.currentUser.set(user);

                    return user;
                })
            );
    }

    public signOut(): Observable<void> {
        return this.httpClient.post<void>(`${this.apiUrl}/token/revoke`, {}, { withCredentials: true })
            .pipe(finalize(() => {
                this.accessToken.set("");
                this.currentUser.set(null);
            }));
    }

    public refreshToken(): Observable<IssuedTokensResponseDto> {
        return this.httpClient.post<IssuedTokensResponseDto>(`${this.apiUrl}/token/refresh`, {}, { withCredentials: true })
            .pipe(
                map((response: IssuedTokensResponseDto) => {
                    this.accessToken.set(response.accessToken);

                    return response;
                })
            );
    }
}