import SovietContactForm from '@/themes/soviet/components/contact-form';
import { getProfileData } from '@/lib/data';
import { Mail, MessageSquare, Linkedin } from 'lucide-react';
import { SiGithub, SiMastodon } from '@icons-pack/react-simple-icons';
import { Card } from '@/themes/soviet/ui/card';

export default function SovietContact() {
  const profile = getProfileData('soviet');

  return (
    <section id="contact" className="w-full py-12 sm:py-20 border-b-4 border-[#B81414]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="font-headline text-3xl font-extrabold uppercase tracking-tight text-[#B81414] dark:text-[#FFC82C] sm:text-4xl md:text-5xl">
            OFFICIAL TELEGRAPH &amp; DISPATCH
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 max-w-5xl mx-auto items-start">
          <Card className="p-6">
            <div className="mb-6 pb-3 border-b-2 border-[#B81414]">
              <h3 className="font-headline text-xl font-bold uppercase text-[#B81414] dark:text-[#FFC82C]">
                TELEGRAM DISPATCH FORM
              </h3>
            </div>
            <SovietContactForm />
          </Card>

          <Card className="p-6">
            <div className="bg-[#B81414] text-[#FFC82C] px-4 py-2 border-b-2 border-[#FFC82C] -mx-6 -mt-6 mb-6">
              <h3 className="font-headline font-bold text-sm tracking-wider uppercase">
                OFFICIAL TRANSMISSION POST
              </h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-[#B81414] text-[#FFC82C] shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-headline text-xs font-bold uppercase text-[#B81414] dark:text-[#FFC82C]">
                    OFFICIAL ELECTRONIC POST
                  </h4>
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="text-sm font-mono font-bold hover:underline text-foreground block truncate"
                  >
                    {profile.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-[#B81414] text-[#FFC82C] shrink-0">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-headline text-xs font-bold uppercase text-[#B81414] dark:text-[#FFC82C]">
                    STATE CHANNELS
                  </h4>
                  <div className="flex gap-3 pt-2">
                    <a
                      href={profile.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-[#B81414] transition-colors"
                      aria-label="GitHub"
                    >
                      <SiGithub size={18} />
                    </a>
                    <a
                      href={profile.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-[#B81414] transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      href={profile.socialLinks.mastodon}
                      target="_blank"
                      rel="me"
                      className="text-foreground hover:text-[#B81414] transition-colors"
                      aria-label="Mastodon"
                    >
                      <SiMastodon size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
