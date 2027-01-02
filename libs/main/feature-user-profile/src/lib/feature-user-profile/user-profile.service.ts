import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable, tap } from "rxjs";
import { AuthenticationService } from "@org/shared/ng-common/authentication";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/ng-common/util";
import { UserResponseDto, UpdateUserPasswordRequestDto, UpdateUserRequestDto } from "@org/shared/contracts";

@Injectable()
export class UserProfileService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly apiUrl = `${this.config.apiUrl}/api/users`;
    private readonly authenticationService: AuthenticationService = inject(AuthenticationService);

    public updateProfile(params: UpdateUserRequestDto): Observable<UserResponseDto> {
        return this.httpClient.patch<UserResponseDto>(`${this.apiUrl}/me`, params, { withCredentials: true })
            .pipe(
                tap((user: UserResponseDto) => {
                    this.authenticationService.currentUser.set(user);
                })
            );
    }

    public updatePassword(params: UpdateUserPasswordRequestDto): Observable<void> {
        return this.httpClient.patch<void>(`${this.apiUrl}/me/password`, params, { withCredentials: true });
    }
}