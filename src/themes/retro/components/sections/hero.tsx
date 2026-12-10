'use client';

import { getProfileData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Button } from '@/themes/retro/ui/button';
import { Mail, Download, Linkedin } from 'lucide-react';
import { SiGithub, SiMastodon } from '@icons-pack/react-simple-icons';
import ScrollReveal from '@/components/ui/scroll-reveal';

export default function Hero() {
  const profile = getProfileData('retro');
  const profileImage = PlaceHolderImages.find((p) => p.id === 'profile');
  const avatarUrl = profile.avatarUrl || profileImage?.imageUrl || '/images/profile.png';

  return (
    <section id="about" className="relative w-full overflow-hidden py-12 sm:py-24 lg:py-32">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <ScrollReveal direction="left" duration={0.6}>
            <div className="flex flex-col justify-center space-y-4">
              <h1 className="font-headline text-3xl font-bold tracking-tight text-neon-yellow sm:text-5xl retro-glow uppercase">
                {profile.name}
              </h1>
              <div className="inline-block retro-panel border-2 border-border-bevel p-2 bg-[#000080]">
                <h2 className="font-headline font-bold text-neon-lime sm:text-xl uppercase">
                  {profile.title}
                </h2>
              </div>
              <p className="max-w-[600px] text-star-white font-bold md:text-lg">
                {profile.introduction}
              </p>
              <div className="flex flex-col gap-4 sm:flex-row pt-2">
                <Button asChild size="lg" className="shadow-md">
                  <a href="#contact">
                    <Mail className="mr-2 h-5 w-5" /> MESSAGE ME
                  </a>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-5 w-5" /> DOWNLOAD.EXE
                  </a>
                </Button>
              </div>
              <div className="flex gap-4 pt-2">
                <Button asChild variant="outline" size="icon" className="rounded-none">
                  <a href={profile.socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <SiGithub color="currentColor" size={20} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="icon" className="rounded-none">
                  <a href={profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin color="currentColor" size={20} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="icon" className="rounded-none">
                  <a href={profile.socialLinks.mastodon} target="_blank" rel="me" aria-label="Mastodon">
                    <SiMastodon color="currentColor" size={20} />
                  </a>
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" duration={0.6} delay={0.1}>
            <div className="relative flex items-center justify-center">
              <div className="retro-panel p-2 bg-[#c0c0c0]">
                <div className="relative h-64 w-64 overflow-hidden border-4 border-black border-r-white border-b-white sm:h-80 sm:w-80 lg:h-96 lg:w-96">
                  <Image
                    src={avatarUrl}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    className="object-cover grayscale contrast-125 transition-all duration-300 hover:grayscale-0 hover:contrast-100"
                    priority
                  />
                  <div className="retro-scanlines" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
