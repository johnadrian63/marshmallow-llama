import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

import { environment } from "../../../environments/environment";

@Component({
    selector: "app-login",
    templateUrl: "./login.html",
    imports: [RouterLink]
})
export class Login {
    constructor() {
        console.log(environment.appName);
    }
}
