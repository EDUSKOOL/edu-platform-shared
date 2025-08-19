import { describe, it, expect } from 'vitest'
import { RoleSchema, UserSchema } from './schemas'

describe('schemas', () => {
  it('valid role', () => {
    expect(RoleSchema.parse('admin')).toBe('admin')
  })
  it('user email invalid', () => {
    expect(() => UserSchema.parse({ email: 'bad' })).toThrow()
  })
})
