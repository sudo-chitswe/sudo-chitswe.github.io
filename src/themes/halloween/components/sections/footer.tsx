import { getProfileData } from '@/lib/data';
import { SiGithub, SiMastodon } from '@icons-pack/react-simple-icons';
import { Linkedin, Ghost } from 'lucide-react';

export default function HalloweenFooter() {
  const profile = getProfileData('halloween');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="stone-slab-texture w-full text-stone-300 border-t-2 border-[#443D36] py-8">
      <div className="container mx-auto px-4 md:pl-6 md:pr-48">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <Ghost className="h-5 w-5 text-orange-400" />
            <p className="font-creepster text-lg tracking-wider text-orange-400 stone-engraved-text">
              &copy; {currentYear} {profile.name}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={profile.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="stone-btn p-2 rounded-xl text-stone-300 hover:text-orange-400"
              aria-label="GitHub"
            >
              <SiGithub size={18} color="currentColor" />
            </a>
            <a
              href={profile.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="stone-btn p-2 rounded-xl text-stone-300 hover:text-orange-400"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={profile.socialLinks.mastodon}
              target="_blank"
              rel="me"
              className="stone-btn p-2 rounded-xl text-stone-300 hover:text-orange-400"
              aria-label="Mastodon"
            >
              <SiMastodon size={18} color="currentColor" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
