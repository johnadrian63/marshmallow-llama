import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

import { FeatureAuth } from "../feature.auth";

@Component({
    selector: "lib-feature-auth-login",
    templateUrl: "./feature-auth-login.html",
    styleUrl: "./feature-auth-login.css",
    imports: [RouterLink],
})
export class FeatureAuthLogin extends FeatureAuth { }
