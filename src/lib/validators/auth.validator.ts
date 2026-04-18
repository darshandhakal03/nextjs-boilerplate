import { loginDtoSchema, registerDtoSchema } from "@/lib/dtos/auth.dto";

export const loginValidator = loginDtoSchema;
export const registerValidator = registerDtoSchema;
