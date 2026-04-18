import { redirect } from "next/navigation";

import { MainLayout } from "@/components/layouts/main-layout";
import { AppProviders } from "@/components/providers/app-providers";
import { auth } from "@/lib/auth/auth";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <AppProviders>
      <MainLayout>{children}</MainLayout>
    </AppProviders>
  );
}
