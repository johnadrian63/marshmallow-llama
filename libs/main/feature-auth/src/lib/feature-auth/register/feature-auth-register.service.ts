import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ICreateAccountDto } from "@org/contracts";
import { ENVIRONMENT_TOKEN, IEnvironment } from "@org/util";

@Injectable()
export class RegisterService {
    private readonly httpClient: HttpClient = inject(HttpClient);
    private readonly config: IEnvironment = inject(ENVIRONMENT_TOKEN);

    public register(params: ICreateAccountDto): Observable<ICreateAccountDto> {
        return this.httpClient.post<ICreateAccountDto>(`${this.config.apiUrl}/api/account`, params);
    }
}