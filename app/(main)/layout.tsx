"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '../../lib/store';
import { BottomTabBar } from "../../components/layout/BottomTabBar";
import { PatternedBackgroundLayer } from "../../components/ui/PatternedBackgroundLayer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoggedIn, isOnboarded, isHydrated } = useAppContext();
  const router = useRouter();

  // Route guard: redirect to login/onboarding if not authenticated
  useEffect(() => {
    if (!isHydrated) return;
    if (!isLoggedIn) {
      router.replace('/login');
    } else if (!isOnboarded) {
      router.replace('/onboarding');
    }
  }, [isLoggedIn, isOnboarded, isHydrated, router]);

  // Show nothing while hydrating or while redirecting
  if (!isHydrated || !isLoggedIn || !isOnboarded) {
    return (
      <div className="h-dvh flex items-center justify-center bg-[#f5f7f6] dark:bg-[#0c1220]">
        <div className="w-8 h-8 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      <PatternedBackgroundLayer />
      <div className="mx-auto w-full max-w-md h-dvh flex flex-col relative" style={{ zIndex: 1 }}>
        <div className="flex-1 overflow-y-auto pb-[88px]">
          {children}
        </div>
        <BottomTabBar />
      </div>
    </>
  );
}
