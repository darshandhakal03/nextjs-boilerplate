"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";

import { loginAction } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { Form, FormInputField } from "@/components/ui/form";
import { type LoginDto, loginDtoSchema } from "@/lib/dtos/auth.dto";

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const { register, handleSubmit, formState } = useForm<LoginDto>({
    resolver: zodResolver(loginDtoSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: LoginDto) => {
    setError(null);
    startTransition(async () => {
      const result = await loginAction(values);
      if (result?.error) {
        setError(result.error);
      }
    });
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormInputField
        name="email"
        label="Email"
        register={register}
        error={formState.errors.email?.message}
        inputProps={{ type: "email", autoComplete: "email" }}
      />
      <FormInputField
        name="password"
        label="Password"
        register={register}
        error={formState.errors.password?.message}
        inputProps={{ type: "password", autoComplete: "current-password" }}
      />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button type="submit" disabled={pending} className="w-full" aria-label="Sign in">
        {pending ? "Signing in..." : "Sign in"}
      </Button>
      <p className="text-sm text-slate-600">
        Need an account?{" "}
        <Link className="text-blue-600 hover:underline" href="/register">
          Create one
        </Link>
      </p>
    </Form>
  );
}
