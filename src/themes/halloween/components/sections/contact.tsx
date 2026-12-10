import HalloweenContactForm from '@/themes/halloween/components/contact-form';
import { getProfileData } from '@/lib/data';
import { Mail, MessageSquare, Linkedin } from 'lucide-react';
import { SiGithub, SiMastodon } from '@icons-pack/react-simple-icons';

export default function HalloweenContact() {
  const profile = getProfileData('halloween');

  return (
    <section id="contact" className="stone-bg-noise w-full py-12 sm:py-20 border-b-2 border-[#443D36]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="font-creepster text-4xl font-extrabold uppercase tracking-wider text-orange-400 sm:text-5xl md:text-6xl stone-engraved-text drop-shadow-[0_2px_10px_rgba(255,107,0,0.3)]">
            Contact
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 max-w-5xl mx-auto items-start">
          <div className="stone-slab-texture rounded-2xl border border-[#443D36] p-6 shadow-[0_6px_25px_rgba(0,0,0,0.7)]">
            <h3 className="text-lg font-bold text-stone-100 pb-3 mb-5 border-b border-[#443D36]">
              Send a Message
            </h3>
            <HalloweenContactForm />
          </div>

          <div className="stone-slab-texture rounded-2xl border border-[#443D36] p-6 shadow-[0_6px_25px_rgba(0,0,0,0.7)]">
            <h3 className="font-bold text-sm tracking-wider uppercase font-mono text-orange-400 pb-3 border-b border-[#443D36] mb-5">
              Direct Contact
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-[#26211C] text-orange-400 rounded-xl shrink-0 border border-orange-500/40">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-xs uppercase text-stone-400 font-mono">
                    Email
                  </h4>
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="text-sm font-mono font-semibold hover:underline text-stone-100 hover:text-orange-400 transition-colors block truncate"
                  >
                    {profile.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-[#26211C] text-orange-400 rounded-xl shrink-0 border border-orange-500/40">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase text-stone-400 font-mono">
                    Links
                  </h4>
                  <div className="flex gap-3 pt-2">
                    <a
                      href={profile.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone-300 hover:text-orange-400 transition-colors"
                      aria-label="GitHub"
                    >
                      <SiGithub size={18} />
                    </a>
                    <a
                      href={profile.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone-300 hover:text-orange-400 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      href={profile.socialLinks.mastodon}
                      target="_blank"
                      rel="me"
                      className="text-stone-300 hover:text-orange-400 transition-colors"
                      aria-label="Mastodon"
                    >
                      <SiMastodon size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
