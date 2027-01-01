import { ICreateUserRequestDto } from "@org/shared/contracts";

export interface IRegisterForm extends ICreateUserRequestDto {
    confirmPassword: string;
    terms: boolean;
}