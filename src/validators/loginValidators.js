import {email, z} from "zod"
export const loginSchema = z.object({
    email:z.string().lowercase().trim().regex(/^\S+@\S+\.\S+$/, "emailFormat"),
    password:z.string().min(8 , "invalidPassword")
}) 