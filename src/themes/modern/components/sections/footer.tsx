import { getProfileData } from '@/lib/data';

export default function Footer() {
  const profile = getProfileData('modern');

  return (
    <footer className="w-full border-t bg-muted/40 py-8">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:pr-20 md:px-6 md:pr-24">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
