import { getProfileData } from '@/lib/data';

export default function Footer() {
  const profile = getProfileData('retro');

  return (
    <footer className="w-full border-t-2 border-border-bevel bg-bg-panel py-8">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:pr-20 md:px-6 md:pr-24">
        <p className="text-sm font-bold text-neon-magenta uppercase">
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#" className="retro-bevel-btn px-2 py-1 text-xs">
          [ BACK TO TOP ^ ]
        </a>
      </div>
    </footer>
  );
}
