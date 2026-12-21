import { IRegisterDto } from "@packages/contracts";

export interface IRegisterForm extends IRegisterDto {
    confirmPassword: string;
}

