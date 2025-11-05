'use client';

import { Wand2 } from 'lucide-react';
import { ApiKeyDialog } from './api-key-dialog';
import { SidebarTrigger } from '@/components/ui/sidebar';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <div className="hidden items-center gap-2 md:flex">
          <Wand2 className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-semibold tracking-tight">ShopSavvy AI</h1>
        </div>
      </div>
      <ApiKeyDialog />
    </header>
  );
}
