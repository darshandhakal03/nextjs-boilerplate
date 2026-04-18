import { redirect } from "next/navigation";

import { LoginForm } from "@/components/forms/login-form";
import { AuthLayout } from "@/components/layouts/auth-layout";
import { auth } from "@/lib/auth/auth";

export default async function LoginPage() {
  const session = await auth();

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <AuthLayout title="Welcome back" description="Sign in with your credentials.">
      <LoginForm />
    </AuthLayout>
  );
}
