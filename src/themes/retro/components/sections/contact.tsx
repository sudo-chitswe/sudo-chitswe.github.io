import ContactForm from '@/themes/retro/components/contact-form';
import { getProfileData } from '@/lib/data';
import { Mail, MessageSquare, Linkedin } from 'lucide-react';
import { SiGithub, SiMastodon } from '@icons-pack/react-simple-icons';
import { Card, CardContent } from '@/themes/retro/ui/card';

export default function Contact() {
  const profile = getProfileData('retro');

  return (
    <section id="contact" className="w-full bg-card py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-8 max-w-6xl mx-auto items-start">
          <div className="space-y-6 lg:col-span-1">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl text-neon-cyan retro-glow uppercase">
              CONTACT.EXE
            </h2>

            <div className="space-y-4">
              <Card className="flex flex-col p-0 overflow-hidden retro-panel transition-none !bg-[#c0c0c0]">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-10 w-10 items-center justify-center border-4 border-black border-r-white border-b-white bg-[#000080] text-white shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#800080] uppercase">Email</p>
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="text-sm font-bold text-black uppercase font-body block truncate"
                    >
                      {profile.contact.email}
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card className="flex flex-col p-0 overflow-hidden retro-panel transition-none !bg-[#c0c0c0]">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-10 w-10 items-center justify-center border-4 border-black border-r-white border-b-white bg-[#000080] text-white shrink-0">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#800080] uppercase">Links</p>
                    <div className="flex gap-4 pt-1">
                      <a
                        href={profile.socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black hover:text-[#000080]"
                        aria-label="GitHub"
                      >
                        <SiGithub size={18} />
                      </a>
                      <a
                        href={profile.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black hover:text-[#000080]"
                        aria-label="LinkedIn"
                      >
                        <Linkedin size={18} />
                      </a>
                      <a
                        href={profile.socialLinks.mastodon}
                        target="_blank"
                        rel="me"
                        className="text-black hover:text-[#000080]"
                        aria-label="Mastodon"
                      >
                        <SiMastodon size={18} />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
