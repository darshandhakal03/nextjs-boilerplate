import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";

import { getUserSummariesAction } from "@/app/(protected)/dashboard/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardQuickActions } from "@/config/site";
import { auth } from "@/lib/auth/auth";
import { can } from "@/lib/auth/authorization";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Enterprise operations dashboard with secure user visibility and quick actions.",
};

const UserCard = dynamic(
  () => import("@/components/dashboard/user-card").then((module) => module.UserCard),
  {
    loading: () => (
      <div className="rounded-xl border bg-card p-6 text-sm text-foreground/70">
        Loading user card...
      </div>
    ),
  },
);

export default async function DashboardPage() {
  const session = await auth();
  const role = session?.user?.role;
  const users = await getUserSummariesAction();
  const totalUsers = users.length;
  const adminUsers = users.filter((user) => user.role === "admin").length;
  const standardUsers = totalUsers - adminUsers;
  const activeRate = totalUsers > 0 ? Math.round((standardUsers / totalUsers) * 100) : 0;
  const visibleQuickActions = dashboardQuickActions.filter(
    (item) => !item.permission || can(role, item.permission),
  );

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Executive dashboard</h1>
        <p className="text-sm text-foreground/70">
          Unified visibility for authenticated users, access controls, and operational data.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="mb-0">
            <CardDescription>Total users</CardDescription>
            <CardTitle className="text-3xl">{totalUsers}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="mb-0">
            <CardDescription>Admin accounts</CardDescription>
            <CardTitle className="text-3xl">{adminUsers}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="mb-0">
            <CardDescription>Standard accounts</CardDescription>
            <CardTitle className="text-3xl">{standardUsers}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="mb-0">
            <CardDescription>Adoption rate</CardDescription>
            <CardTitle className="text-3xl">{activeRate}%</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <UserCard />
          <Card>
            <CardHeader>
              <CardTitle>Directory snapshot</CardTitle>
              <CardDescription>
                User records loaded through secure server actions and repository/server modules.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-lg border bg-background p-4 text-xs text-foreground/80">
                {JSON.stringify(users, null, 2)}
              </pre>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick actions</CardTitle>
              <CardDescription>Reusable shortcuts for common operational tasks.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {visibleQuickActions.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg border bg-background px-4 py-3 transition-colors hover:bg-muted"
                >
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-foreground/70">{item.description}</p>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
