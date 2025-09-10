import z from "zod";

export const loginShema = z.object({
    email: z.string().email(),
    password: z.string(),
})

export const registerShema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    username: z
        .string()
        .min(3, "Username name must be at least 3 characters")
        .max(63, "Username must be less than 63 characters")
        .regex(
            /^[a-z0-9][a-z0-9-]*[a-z-0-9]$/,
            "Username can only contain lowercase laatters, numbers and hyyphens, It must start and end with a latter or number"
        )
        .refine(
            (val) => !val.includes("--"),
            "Username cannot contain consecutive hyphens"
        )
        .transform((val) => val.toLocaleLowerCase()),
});