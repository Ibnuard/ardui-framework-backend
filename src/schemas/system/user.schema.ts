import { z } from "zod";

export const createUserSchema = z.object({
    user_name: z.string().min(3),
    display_name: z.string().min(3),
    user_email: z.email().optional().nullable(),
    password: z.string().min(6),
    avatar_url: z.url().optional().nullable(),
    role_id: z.number().optional().nullable(),
    is_active: z.boolean().optional(),
    is_locked: z.boolean().optional(),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
