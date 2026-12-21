import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Observable } from "rxjs";

@Service()
export class PetService {
    // private readonly apiUrl: string = "http://localhost:3000/api/sandbox/pet";
    private readonly apiUrl: string = "https://marshmallow-llama.vercel-api.app/api/sandbox/pet";
    private readonly http: HttpClient = inject(HttpClient);

    public postPet(params: IPet): Observable<any> {
        return this.http.post(this.apiUrl, params);
    }
}
