import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IAccount, IRegisterDto } from "@packages/contracts";

import { ENVIRONMENT_CONFIG_TOKEN } from "../../../token";
import { IEnvironment } from "../../../environments/environment.type";

@Injectable()
export class RegisterService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_CONFIG_TOKEN);

    public register(params: IRegisterDto): Observable<IAccount> {
        return this.httpClient.post<IAccount>(`${this.config.apiUrl}/api/account`, params);
    }
}