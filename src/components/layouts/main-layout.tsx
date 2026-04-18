import type { ReactNode } from 'react';

import { ProtectedShell } from '@/components/layouts/protected-shell';

export function MainLayout({ children }: { children: ReactNode }) {
  return <ProtectedShell>{children}</ProtectedShell>;
}
