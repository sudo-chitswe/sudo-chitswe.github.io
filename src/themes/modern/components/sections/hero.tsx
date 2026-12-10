'use client';

import { getProfileData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Mail, Download, Linkedin } from 'lucide-react';
import { SiGithub, SiMastodon } from '@icons-pack/react-simple-icons';
import dynamic from 'next/dynamic';
import ScrollReveal from '@/components/ui/scroll-reveal';

const ThreeCanvas = dynamic(() => import('@/components/ui/three-canvas'), {
  ssr: false,
  loading: () => (
    <div className="h-[320px] w-[320px] sm:h-[400px] sm:w-[400px] lg:h-[450px] lg:w-[450px] rounded-full bg-primary/5" />
  ),
});

export default function Hero() {
  const profile = getProfileData('modern');
  const profileImage = PlaceHolderImages.find((p) => p.id === 'profile');
  const avatarUrl = profile.avatarUrl || profileImage?.imageUrl || '/images/profile.png';

  return (
    <section id="about" className="relative w-full overflow-hidden bg-card py-16 sm:py-24 lg:py-32">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <ScrollReveal direction="left" duration={0.6}>
            <div className="flex flex-col justify-center space-y-4">
              <h1 className="font-headline text-4xl font-semibold tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
                {profile.name}
              </h1>
              <h2 className="font-headline text-xl font-medium tracking-tight text-accent sm:text-2xl">
                {profile.title}
              </h2>
              <p className="max-w-[560px] text-muted-foreground md:text-lg leading-relaxed">
                {profile.introduction}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row pt-2">
                <Button asChild size="lg">
                  <a href="#contact">
                    <Mail className="mr-2 h-4 w-4" /> Contact Me
                  </a>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" /> Download Resume
                  </a>
                </Button>
              </div>
              <div className="flex gap-3 pt-2">
                <Button asChild variant="outline" size="icon" className="rounded-lg">
                  <a href={profile.socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <SiGithub color="currentColor" size={18} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="icon" className="rounded-lg">
                  <a href={profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin size={18} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="icon" className="rounded-lg">
                  <a href={profile.socialLinks.mastodon} target="_blank" rel="me" aria-label="Mastodon">
                    <SiMastodon color="currentColor" size={18} />
                  </a>
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" duration={0.6} delay={0.1}>
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center opacity-80 pointer-events-auto">
                <ThreeCanvas />
              </div>

              <div className="relative z-10 h-56 w-56 overflow-hidden rounded-full border-4 border-background shadow-xl sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                <Image
                  src={avatarUrl}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
