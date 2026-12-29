import { IRegisterRequestDto } from "@org/shared/contracts";

export interface IRegisterForm extends IRegisterRequestDto {
    confirmPassword: string;
    terms: boolean;
}