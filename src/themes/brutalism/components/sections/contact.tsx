import ContactForm from '@/themes/brutalism/components/contact-form';
import { getProfileData } from '@/lib/data';
import { Mail, MessageSquare, Linkedin } from 'lucide-react';
import { SiGithub, SiMastodon } from '@icons-pack/react-simple-icons';
import { Card, CardContent } from '@/themes/brutalism/ui/card';

export default function Contact() {
  const profile = getProfileData('brutalism');

  return (
    <section id="contact" className="w-full bg-card py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-8 max-w-6xl mx-auto items-start">
          <div className="space-y-6 lg:col-span-1">
            <h2 className="font-mono text-4xl font-bold tracking-tighter uppercase sm:text-5xl text-foreground">
              [07] Contact
            </h2>

            <div className="space-y-4">
              <Card className="brutal-border bg-accent-yellow transition-none brutal-hover brutal-shadow">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-10 w-10 items-center justify-center brutal-border bg-white text-black">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold font-mono uppercase text-black">Email</p>
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="text-sm font-bold font-mono text-black hover:underline block truncate"
                    >
                      {profile.contact.email}
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card className="brutal-border bg-accent-green transition-none brutal-hover brutal-shadow">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-10 w-10 items-center justify-center brutal-border bg-white text-black">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold font-mono uppercase text-black">Links</p>
                    <div className="flex gap-4 pt-2">
                      <a
                        href={profile.socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black hover:text-white transition-none"
                        aria-label="GitHub"
                      >
                        <SiGithub size={20} />
                      </a>
                      <a
                        href={profile.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black hover:text-white transition-none"
                        aria-label="LinkedIn"
                      >
                        <Linkedin size={20} />
                      </a>
                      <a
                        href={profile.socialLinks.mastodon}
                        target="_blank"
                        rel="me"
                        className="text-black hover:text-white transition-none"
                        aria-label="Mastodon"
                      >
                        <SiMastodon size={20} />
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
