import { GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '@/lib/data';

export default function Education() {
  return (
    <section id="education" className="w-full py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center">
          <h2 className="font-headline text-3xl font-semibold tracking-tight sm:text-4xl">
            Education
          </h2>
        </div>
        <div className="relative mx-auto mt-12 max-w-3xl">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 transform bg-border" />
          {EDUCATION_DATA.map((edu, index) => (
            <div
              key={edu.id}
              className={`relative mb-8 flex w-full items-center ${
                index % 2 === 0 ? 'justify-start' : 'justify-end'
              }`}
            >
              <div
                className={`w-1/2 ${
                  index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'
                }`}
              >
                <div className="rounded-xl border border-border/60 bg-card p-5 shadow-sm">
                  <h3 className="font-headline text-lg font-semibold text-primary">
                    {edu.institution}
                  </h3>
                  <p className="font-medium">{edu.degree}</p>
                  <p className="text-sm text-muted-foreground tabular-nums">{edu.years}</p>
                </div>
              </div>
              <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transform">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <GraduationCap className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
