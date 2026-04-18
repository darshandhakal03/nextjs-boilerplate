import type { ReactNode } from 'react';

import { AuthCardLayout } from '@/components/layouts/auth-card-layout';

type AuthLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AuthLayout({ title, description, children }: AuthLayoutProps) {
  return (
    <AuthCardLayout title={title} description={description}>
      {children}
    </AuthCardLayout>
  );
}
