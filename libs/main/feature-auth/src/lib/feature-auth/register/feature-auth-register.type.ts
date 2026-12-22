import { ICreateAccountDto } from "@org/contracts";

export interface IRegisterForm extends ICreateAccountDto {
    confirmPassword: string;
    terms: boolean;
}