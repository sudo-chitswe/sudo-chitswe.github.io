import ChristmasContactForm from '@/themes/christmas/components/contact-form';
import { getProfileData } from '@/lib/data';
import { Mail, MessageSquare, Linkedin } from 'lucide-react';
import { SiGithub, SiMastodon } from '@icons-pack/react-simple-icons';

export default function ChristmasContact() {
  const profile = getProfileData('christmas');

  return (
    <section id="contact" className="w-full py-16 md:py-24 border-b border-emerald-500/30 bg-[#05160C] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center text-center mb-14">
          <h2 className="font-christmas text-5xl sm:text-6xl text-red-500 dark:text-yellow-400 tracking-wide drop-shadow-[0_0_15px_rgba(212,36,38,0.4)]">
            Contact
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
          <div className="space-y-4">
            <div className="rounded-2xl border border-emerald-500/30 bg-[#0C2A18]/80 backdrop-blur-md p-5 flex items-center gap-4 shadow-lg hover:border-yellow-400/60 transition-colors">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-950 border border-emerald-500/40 text-yellow-400 shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-emerald-300">Email</p>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="text-xs sm:text-sm font-semibold text-emerald-100 hover:text-yellow-300 hover:underline transition-colors block truncate"
                >
                  {profile.contact.email}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-[#0C2A18]/80 backdrop-blur-md p-5 flex items-center gap-4 shadow-lg hover:border-yellow-400/60 transition-colors">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-950 border border-emerald-500/40 text-yellow-400 shrink-0">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-mono text-emerald-300">Links</p>
                <div className="flex gap-4 pt-1">
                  <a
                    href={profile.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-200 hover:text-yellow-400 transition-colors"
                    aria-label="GitHub"
                  >
                    <SiGithub size={18} />
                  </a>
                  <a
                    href={profile.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-200 hover:text-yellow-400 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href={profile.socialLinks.mastodon}
                    target="_blank"
                    rel="me"
                    className="text-emerald-200 hover:text-yellow-400 transition-colors"
                    aria-label="Mastodon"
                  >
                    <SiMastodon size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-emerald-500/40 bg-[#0C2A18]/90 backdrop-blur-md p-6 sm:p-8 shadow-2xl">
              <h3 className="font-christmas text-3xl font-bold text-yellow-300 pb-3 mb-6 border-b border-emerald-500/20">
                Send a Message
              </h3>
              <ChristmasContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
