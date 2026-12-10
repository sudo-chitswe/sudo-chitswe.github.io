import { Code2 } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { PortfolioThemeSwitcher } from '@/components/portfolio-theme-switcher';
import { NAV_ITEMS, getProfileData } from '@/lib/data';

export default function Header() {
  const profile = getProfileData('brutalism');

  return (
    <header className="sticky top-0 z-50 w-full brutal-border-4 border-l-0 border-r-0 border-t-0 bg-background">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between mx-auto px-4 md:px-6">
        <a href="#about" className="flex items-center gap-2 transition-none hover:translate-x-[2px] hover:translate-y-[2px]">
          <Code2 className="h-6 w-6 text-foreground" />
          <span className="font-mono text-xl font-bold uppercase tracking-tight">{profile.name}</span>
        </a>

        <div className="flex items-center gap-3">
          <nav className="hidden lg:flex">
            <ul className="flex items-center gap-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-mono uppercase tracking-wider text-xs font-bold text-foreground transition-none hover:bg-accent-yellow hover:text-black px-3 py-2 brutal-border"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <PortfolioThemeSwitcher variant="brutalism" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
