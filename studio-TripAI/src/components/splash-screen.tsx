'use client';

import { useEffect, useState } from 'react';
import { MapPin, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const SPLASH_KEY = 'tripgenius-splash-seen';

export function SplashScreen() {
  const [phase, setPhase] = useState<'idle' | 'show' | 'exit' | 'hidden'>('idle');

  useEffect(() => {
    if (sessionStorage.getItem(SPLASH_KEY)) {
      setPhase('hidden');
      return;
    }

    sessionStorage.setItem(SPLASH_KEY, '1');
    setPhase('show');

    const exitTimer = setTimeout(() => setPhase('exit'), 2400);
    const hideTimer = setTimeout(() => setPhase('hidden'), 3000);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (phase === 'idle' || phase === 'hidden') return null;

  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-500 ease-out',
        phase === 'exit' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      )}
      aria-hidden={phase === 'exit'}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-accent/10" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[min(90vw,520px)] h-[min(90vw,520px)] bg-primary/15 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center animate-in fade-in zoom-in-95 duration-700">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 border border-primary/20 shadow-lg neon-glow">
          <MapPin className="h-10 w-10 text-primary" strokeWidth={2.2} />
          <Sparkles className="absolute -right-1 -top-1 h-5 w-5 text-accent animate-pulse" />
        </div>

        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            Trip<span className="text-primary">Genius</span>AI
          </h1>
          <p className="text-sm sm:text-base font-medium text-muted-foreground tracking-wide">
            AI Travel Planner for Incredible India
          </p>
        </div>

        <div className="w-48 h-1 rounded-full bg-muted overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-primary animate-splash-progress" />
        </div>
      </div>
    </div>
  );
}
