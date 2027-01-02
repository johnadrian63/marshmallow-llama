import { CreateUserRequestDto } from "@org/shared/contracts";

export interface IRegisterForm extends CreateUserRequestDto {
    confirmPassword: string;
    terms: boolean;
}