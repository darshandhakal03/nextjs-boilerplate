import bcrypt from 'bcryptjs';

import type { LoginDto, RegisterDto } from '@/lib/dtos/auth.dto';
import { mapDbUserToSafeUser } from '@/lib/mappers/user.mapper';
import { createUser, getUserByEmail } from '@/repository/user';

export async function validateCredentials(input: LoginDto) {
  const user = await getUserByEmail(input.email);

  if (!user?.passwordHash) {
    return null;
  }

  const isValid = await bcrypt.compare(input.password, user.passwordHash);

  if (!isValid || !user.isActive) {
    return null;
  }

  return mapDbUserToSafeUser(user);
}

export async function registerUser(input: RegisterDto) {
  const existingUser = await getUserByEmail(input.email);

  if (existingUser) {
    throw new Error('Email is already in use.');
  }

  const passwordHash = await bcrypt.hash(input.password, 12);

  const user = await createUser({
    email: input.email,
    name: input.name,
    passwordHash,
    role: 'user',
  });

  if (!user) {
    throw new Error('Failed to create user.');
  }

  return mapDbUserToSafeUser(user);
}
