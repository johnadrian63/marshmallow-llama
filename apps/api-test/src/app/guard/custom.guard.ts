import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";

@Injectable()
export class CustomGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        return false;
    }
}