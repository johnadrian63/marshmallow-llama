import { IRegisterRequestDto } from "@org/contracts";

export interface IRegisterForm extends IRegisterRequestDto {
    confirmPassword: string;
    terms: boolean;
}