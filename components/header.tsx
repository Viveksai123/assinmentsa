'use client';

import { signOut } from 'next-auth/react';
import Image from 'next/image';
import { useMemo, useState } from 'react';

type HeaderSession = {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
} | null;

export default function Header({ session }: { session: HeaderSession }) {
  const [imageError, setImageError] = useState(false);

  const initials = useMemo(() => {
    const source = session?.user?.name || session?.user?.email || 'U';
    return source
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part: string) => part[0]?.toUpperCase())
      .join('');
  }, [session?.user?.email, session?.user?.name]);

  const showAvatarImage = session?.user?.image && !imageError;
  const imageSrc = session?.user?.image ?? '';
  const imageAlt = session?.user?.name || 'User';

  return (
    <header className="bg-gray-900/50 backdrop-blur-xl border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600"></div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Explain My Plan
          </h1>
        </div>

        <div className="flex items-center gap-4">
          {showAvatarImage ? (
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border border-white/10 object-cover"
              unoptimized
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-semibold text-white">
              {initials || 'U'}
            </div>
          )}
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-white">
              {session?.user?.name}
            </p>
            <p className="text-xs text-gray-400">{session?.user?.email}</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
}
