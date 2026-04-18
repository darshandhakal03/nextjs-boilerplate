'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';

import { registerAction } from '@/app/(auth)/actions';
import { Button } from '@/components/ui/button';
import { Form, FormInputField } from '@/components/ui/form';
import { type RegisterDto, registerDtoSchema } from '@/lib/dtos/auth.dto';

export function RegisterForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const { register, handleSubmit, formState } = useForm<RegisterDto>({
    resolver: zodResolver(registerDtoSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = (values: RegisterDto) => {
    setError(null);
    startTransition(async () => {
      const result = await registerAction(values);
      if (result?.error) {
        setError(result.error);
      }
    });
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormInputField
        name="name"
        label="Name"
        register={register}
        error={formState.errors.name?.message}
        inputProps={{ autoComplete: 'name' }}
      />
      <FormInputField
        name="email"
        label="Email"
        register={register}
        error={formState.errors.email?.message}
        inputProps={{ type: 'email', autoComplete: 'email' }}
      />
      <FormInputField
        name="password"
        label="Password"
        register={register}
        error={formState.errors.password?.message}
        inputProps={{ type: 'password', autoComplete: 'new-password' }}
      />
      <FormInputField
        name="confirmPassword"
        label="Confirm password"
        register={register}
        error={formState.errors.confirmPassword?.message}
        inputProps={{ type: 'password', autoComplete: 'new-password' }}
      />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button
        type="submit"
        disabled={pending}
        className="w-full"
        aria-label="Register"
      >
        {pending ? 'Creating account...' : 'Create account'}
      </Button>
      <p className="text-sm text-slate-600">
        Already have an account?{' '}
        <Link className="text-blue-600 hover:underline" href="/login">
          Sign in
        </Link>
      </p>
    </Form>
  );
}
