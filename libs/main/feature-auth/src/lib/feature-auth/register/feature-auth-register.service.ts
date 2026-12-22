import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
// import { ICreateAccountDto } from "@packages/contracts";

// import { ENVIRONMENT_CONFIG_TOKEN } from "../../../token";
// import { IEnvironment } from "../../../environments/environment.type";

@Injectable()
export class RegisterService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    // private readonly config: IEnvironment = inject(ENVIRONMENT_CONFIG_TOKEN);

    // public register(params: ICreateAccountDto): Observable<ICreateAccountDto> {
    //     return this.httpClient.post<ICreateAccountDto>(`${this.config.apiUrl}/api/account`, params);
    // }
}