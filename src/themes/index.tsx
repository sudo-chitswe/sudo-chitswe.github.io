import React from 'react';
import type { ThemeId, ThemeMeta } from '@/types/portfolio';
import dynamic from 'next/dynamic';

// Dynamic imports with ssr false to avoid any hydration differences across themes
const ModernTheme = dynamic(() => import('./modern'), {
  ssr: false,
  loading: () => <ThemeLoadingFallback theme="modern" />,
});

const BrutalismTheme = dynamic(() => import('./brutalism'), {
  ssr: false,
  loading: () => <ThemeLoadingFallback theme="brutalism" />,
});

const RetroTheme = dynamic(() => import('./retro'), {
  ssr: false,
  loading: () => <ThemeLoadingFallback theme="retro" />,
});

const SovietTheme = dynamic(() => import('./soviet'), {
  ssr: false,
  loading: () => <ThemeLoadingFallback theme="soviet" />,
});

const HalloweenTheme = dynamic(() => import('./halloween'), {
  ssr: false,
  loading: () => <ThemeLoadingFallback theme="halloween" />,
});

const ChristmasTheme = dynamic(() => import('./christmas'), {
  ssr: false,
  loading: () => <ThemeLoadingFallback theme="christmas" />,
});

export const THEMES: ThemeMeta[] = [
  {
    id: 'modern',
    name: 'Modern 3D',
    tagline: 'Sleek & Interactive',
    description: 'Clean glassmorphism, 3D interactive knot wireframe, smooth scrolling, and modern typography.',
    icon: 'Sparkles',
    accentColor: '#8F00FF',
  },
  {
    id: 'brutalism',
    name: 'Neo-Brutalism',
    tagline: 'Bold & High-Contrast',
    description: 'Stark geometric shapes, punchy drop-shadows, monospace typography, and brutalist wireframe cage.',
    icon: 'Square',
    accentColor: '#FFE600',
  },
  {
    id: 'retro',
    name: 'Retro 90s',
    tagline: 'Cyberpunk & Vintage',
    description: 'CRT scanlines, Windows 95 bevel buttons, rainbow dividers, neon glow, and terminal aesthetics.',
    icon: 'Terminal',
    accentColor: '#00FFFF',
  },
  {
    id: 'soviet',
    name: 'Soviet Constructivist',
    tagline: 'Propaganda & 3D Hammer/Sickle',
    description: 'Constructivist avant-garde typography, 3D interactive golden Hammer & Sickle, and official state archive dossier.',
    icon: 'Flame',
    accentColor: '#B81414',
  },
  {
    id: 'halloween',
    name: 'Halloween Spooky',
    tagline: '3D Jack-o\'-Lantern & Spellcraft',
    description: 'Eerie cobwebs, 3D glowing Jack-o\'-Lantern, potion purple and pumpkin orange palettes, and arcane grimoires.',
    icon: 'Ghost',
    accentColor: '#FF6B00',
  },
  {
    id: 'christmas',
    name: 'Christmas Festive',
    tagline: '3D Snow Tree & Santa Workshop',
    description: 'Falling 3D snowflakes, tiered pine evergreen with glowing star topper, holly red and pine green festive design.',
    icon: 'Gift',
    accentColor: '#D42426',
  },
];

export const THEME_COMPONENTS: Record<ThemeId, React.ComponentType> = {
  modern: ModernTheme,
  brutalism: BrutalismTheme,
  retro: RetroTheme,
  soviet: SovietTheme,
  halloween: HalloweenTheme,
  christmas: ChristmasTheme,
};

function ThemeLoadingFallback({ theme }: { theme: ThemeId }) {
  if (theme === 'soviet') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#161413] text-[#FFC82C] font-headline text-xl font-bold uppercase tracking-widest border-8 border-[#B81414] m-4">
        Loading state archive...
      </div>
    );
  }
  if (theme === 'halloween') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0D0714] text-[#FF6B00] font-creepster text-2xl tracking-wider border-4 border-[#8A2BE2] m-4">
        Summoning portfolio...
      </div>
    );
  }
  if (theme === 'christmas') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0A1810] text-[#F8B229] font-christmas text-3xl font-bold tracking-wide border-4 border-[#D42426] m-4">
        Loading festive theme...
      </div>
    );
  }
  if (theme === 'retro') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#040411] text-[#00FFFF] font-mono text-xl">
        [ SYSTEM BOOTING... ]
      </div>
    );
  }
  if (theme === 'brutalism') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFDF0] text-black font-mono text-xl font-bold uppercase tracking-widest border-8 border-black m-4">
        INITIALIZING BRUTALISM_
      </div>
    );
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}
