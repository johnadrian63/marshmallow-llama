import { ICreateAccountDto } from "@packages/contracts";

export interface IRegisterForm extends ICreateAccountDto {
    confirmPassword: string;
}

