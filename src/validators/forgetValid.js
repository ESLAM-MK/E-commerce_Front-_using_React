import  {z} from "zod"
export const forgetSchema = z.object({
    email:z.string().lowercase().trim().regex(/^\S+@\S+\.\S+$/, "emailFormat"),
}) 