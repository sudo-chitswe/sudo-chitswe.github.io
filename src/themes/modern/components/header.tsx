import { Code2 } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { PortfolioThemeSwitcher } from '@/components/portfolio-theme-switcher';
import { NAV_ITEMS, getProfileData } from '@/lib/data';

export default function Header() {
  const profile = getProfileData('modern');

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between mx-auto px-4 md:px-6">
        <a href="#about" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <Code2 className="h-5 w-5 text-primary" />
          <span className="font-headline text-lg font-semibold tracking-tight">{profile.name}</span>
        </a>

        <div className="flex items-center gap-3">
          <nav className="hidden lg:flex">
            <ul className="flex items-center gap-6 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-medium text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <PortfolioThemeSwitcher variant="modern" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
