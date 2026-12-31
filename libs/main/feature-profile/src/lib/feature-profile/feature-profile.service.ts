import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable, tap } from "rxjs";
import { AuthenticationService } from "@org/shared/ng-common/authentication";
import { IEnvironment, ENVIRONMENT_TOKEN } from "@org/shared/ng-common/util";
import { IUserResponseDto, IUserUpdateRequestDto } from "@org/shared/contracts";

@Injectable()
export class FeatureProfileService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);
    private readonly apiUrl = `${this.config.apiUrl}/api/users`;
    private readonly authenticationService: AuthenticationService = inject(AuthenticationService);

    public updateProfile(params: IUserUpdateRequestDto): Observable<IUserResponseDto> {
        return this.httpClient.patch<IUserResponseDto>(`${this.apiUrl}/me`, params, { withCredentials: true })
            .pipe(
                tap((user: IUserResponseDto) => {
                    this.authenticationService.currentUser.set(user);
                })
            );
    }
}