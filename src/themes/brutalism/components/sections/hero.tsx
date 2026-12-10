'use client';

import { getProfileData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Button } from '@/themes/brutalism/ui/button';
import { Mail, Download, Linkedin } from 'lucide-react';
import { SiGithub, SiMastodon } from '@icons-pack/react-simple-icons';
import dynamic from 'next/dynamic';
import ScrollReveal from '@/themes/brutalism/ui/scroll-reveal';

const ThreeCanvas = dynamic(() => import('@/themes/brutalism/ui/three-canvas'), {
  ssr: false,
  loading: () => (
    <div className="h-[340px] w-[340px] sm:h-[440px] sm:w-[440px] lg:h-[500px] lg:w-[500px] rounded-none bg-muted/20" />
  ),
});

export default function Hero() {
  const profile = getProfileData('brutalism');
  const profileImage = PlaceHolderImages.find((p) => p.id === 'profile');
  const avatarUrl = profile.avatarUrl || profileImage?.imageUrl || '/images/profile.png';

  return (
    <section id="about" className="relative w-full overflow-hidden bg-card py-12 sm:py-24 lg:py-32">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <ScrollReveal direction="left" duration={0.6}>
            <div className="flex flex-col justify-center space-y-6">
              <div>
                <h1 className="font-mono text-5xl font-bold uppercase leading-none tracking-tighter text-black bg-accent-yellow inline-block px-4 py-2 brutal-border brutal-shadow sm:text-6xl md:text-7xl lg:text-8xl">
                  {profile.name}
                </h1>
              </div>
              <div>
                <h2 className="font-mono text-xl font-bold uppercase tracking-wider text-white bg-accent-pink px-4 py-2 inline-block brutal-border brutal-shadow sm:text-2xl">
                  {profile.title}
                </h2>
              </div>
              <p className="max-w-[600px] text-foreground font-medium md:text-lg border-l-4 border-foreground pl-4 bg-card p-4 brutal-shadow-sm brutal-border">
                {profile.introduction}
              </p>
              <div className="flex flex-col gap-4 sm:flex-row pt-2">
                <Button asChild size="lg" className="brutal-shadow brutal-press">
                  <a href="#contact">
                    <Mail className="mr-2 h-5 w-5" /> Contact Me
                  </a>
                </Button>
                <Button asChild variant="secondary" size="lg" className="brutal-shadow brutal-press">
                  <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-5 w-5" /> Download Resume
                  </a>
                </Button>
              </div>
              <div className="flex gap-4 pt-2">
                <Button asChild variant="outline" size="icon" className="brutal-shadow brutal-press">
                  <a href={profile.socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <SiGithub color="currentColor" size={20} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="icon" className="brutal-shadow brutal-press">
                  <a href={profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin color="currentColor" size={20} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="icon" className="brutal-shadow brutal-press">
                  <a href={profile.socialLinks.mastodon} target="_blank" rel="me" aria-label="Mastodon">
                    <SiMastodon color="currentColor" size={20} />
                  </a>
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" duration={0.6} delay={0.1}>
            <div className="relative flex items-center justify-center p-6 sm:p-10 lg:p-12">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
                <ThreeCanvas />
              </div>

              <div className="relative z-10 h-56 w-56 overflow-hidden rounded-none brutal-border bg-white brutal-shadow hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-transform sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                <Image
                  src={avatarUrl}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-300"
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
