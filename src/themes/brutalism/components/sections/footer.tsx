import { getProfileData } from '@/lib/data';

export default function Footer() {
  const profile = getProfileData('brutalism');

  return (
    <footer className="w-full border-t-4 border-foreground bg-background py-8">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:pr-20 md:px-6 md:pr-24">
        <p className="text-sm font-mono font-bold uppercase text-foreground">
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <a
          href="#"
          className="text-xs font-mono font-bold uppercase bg-accent-yellow text-black px-3 py-1.5 brutal-border brutal-shadow-sm brutal-hover transition-none"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
