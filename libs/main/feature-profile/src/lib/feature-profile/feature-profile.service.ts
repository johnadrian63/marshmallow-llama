import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable, tap } from "rxjs";
import { AuthenticationService } from "@org/shared/ng-common/authentication";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/ng-common/util";
import { IUserResponseDto, IUpdateUserPasswordRequestDto, IUpdateUserRequestDto } from "@org/shared/contracts";

@Injectable()
export class FeatureProfileService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly apiUrl = `${this.config.apiUrl}/api/users`;
    private readonly authenticationService: AuthenticationService = inject(AuthenticationService);

    public updateProfile(params: IUpdateUserRequestDto): Observable<IUserResponseDto> {
        return this.httpClient.patch<IUserResponseDto>(`${this.apiUrl}/mes`, params, { withCredentials: true })
            .pipe(
                tap((user: IUserResponseDto) => {
                    this.authenticationService.currentUser.set(user);
                })
            );
    }

    public updatePassword(params: IUpdateUserPasswordRequestDto): Observable<void> {
        return this.httpClient.patch<void>(`${this.apiUrl}/me/password`, params, { withCredentials: true });
    }
}