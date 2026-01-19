'use client';

import Image from 'next/image';
import { Bell, Search, User } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Input } from './ui/input';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Header() {
  const avatarImage = PlaceHolderImages.find((img) => img.id === 'avatar');

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <SidebarTrigger className="md:hidden" />

      <div className="relative flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search settlement..."
          className="w-full rounded-lg bg-card pl-8 md:w-[200px] lg:w-[320px]"
        />
      </div>

      <div className="flex flex-1 items-center justify-end gap-4">
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5 text-foreground" />
          <span className="sr-only">Toggle notifications</span>
        </Button>
        <Button variant="ghost" className="relative h-9 w-9 rounded-full">
          {avatarImage && (
            <Image
              src={avatarImage.imageUrl}
              alt="User Avatar"
              data-ai-hint={avatarImage.imageHint}
              fill
              className="rounded-full object-cover"
            />
          )}
          {!avatarImage && <User className="h-5 w-5" />}
        </Button>
      </div>
    </header>
  );
}
