import { Controller, Get, UseGuards } from '@nestjs/common';

import { Roles } from "./roles.decorator.js";
import { RolesGuard } from "./roles.guard.js";
import { CustomGuard } from "./custom.guard.js";

@Controller()
export class GuardController {
    @Get()
    @UseGuards(CustomGuard)
    public check() {
        return "This is guard route.";
    }

    @Get("roles")
    @Roles(["admin"])
    @UseGuards(RolesGuard)
    public roles() {
        return "roles";
    }
}