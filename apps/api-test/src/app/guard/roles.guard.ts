import { CanActivate, ExecutionContext, Inject, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";

import { Roles } from "./roles.decorator.js";

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(@Inject(Reflector) private readonly reflector: Reflector) { }

    public canActivate(context: ExecutionContext): boolean {
        const roles = this.reflector.get(Roles, context.getHandler());

        if (!roles) {
            return true;
        }

        return roles.includes("admin");
    }
}