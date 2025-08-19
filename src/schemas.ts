import { z } from 'zod'

export const RoleSchema = z.enum(['admin', 'teacher', 'student'])
export type Role = z.infer<typeof RoleSchema>

export const UserSchema = z.object({
  email: z.string().email(),
  role: RoleSchema.optional()
})
