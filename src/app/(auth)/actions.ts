'use server';

import { AuthError } from 'next-auth';

import { signIn } from '@/lib/auth/auth';
import { type LoginDto, type RegisterDto } from '@/lib/dtos/auth.dto';
import {
  loginValidator,
  registerValidator,
} from '@/lib/validators/auth.validator';
import { registerUser } from '@/server/auth';

export async function loginAction(payload: LoginDto) {
  const parsed = loginValidator.safeParse(payload);

  if (!parsed.success) {
    return { error: 'Invalid credentials payload.' };
  }

  try {
    await signIn('credentials', {
      ...parsed.data,
      redirectTo: '/dashboard',
    });

    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: 'Invalid email or password.' };
    }

    throw error;
  }
}

export async function registerAction(payload: RegisterDto) {
  const parsed = registerValidator.safeParse(payload);

  if (!parsed.success) {
    return { error: 'Invalid registration payload.' };
  }

  try {
    await registerUser(parsed.data);
  } catch (error) {
    if (error instanceof Error) {
      return { error: error.message };
    }

    return { error: 'Unable to register user.' };
  }

  try {
    await signIn('credentials', {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: '/dashboard',
    });

    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: 'Account created, but sign in failed. Please log in manually.' };
    }

    throw error;
  }
}
