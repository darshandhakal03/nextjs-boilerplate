import { redirect } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth/auth";

export default async function AdminPage() {
  const session = await auth();

  if (session?.user.role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Admin panel</h1>
      <Card>
        <CardHeader>
          <CardTitle>Restricted area</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-foreground/80">
          Only administrators can access this page. Role-aware checks run in proxy and server
          components.
        </CardContent>
      </Card>
    </section>
  );
}
