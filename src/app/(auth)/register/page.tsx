import { redirect } from "next/navigation";

import { RegisterForm } from "@/components/forms/register-form";
import { AuthLayout } from "@/components/layouts/auth-layout";
import { auth } from "@/lib/auth/auth";

export default async function RegisterPage() {
  const session = await auth();

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <AuthLayout title="Create account" description="Get started with your new workspace.">
      <RegisterForm />
    </AuthLayout>
  );
}
