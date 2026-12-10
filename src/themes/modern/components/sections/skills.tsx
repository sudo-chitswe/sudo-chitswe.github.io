import { Badge } from '@/components/ui/badge';
import { SKILLS_BY_LEVEL, SOFT_SKILLS } from '@/lib/data';
import { Code, Users } from 'lucide-react';

const levelVariants: { [key: string]: 'default' | 'secondary' | 'outline' } = {
  Expert: 'default',
  Intermediate: 'secondary',
  Beginner: 'outline',
};

export default function Skills() {
  return (
    <section id="skills" className="w-full py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center">
          <h2 className="font-headline text-3xl font-semibold tracking-tight sm:text-4xl">
            Skills
          </h2>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:max-w-5xl">
          <div className="space-y-6">
            <h3 className="flex items-center justify-center gap-2 font-headline text-xl font-semibold md:justify-start">
              <Code className="h-5 w-5 text-primary" />
              Technical Skills
            </h3>
            {Object.entries(SKILLS_BY_LEVEL).map(([level, skills]) => (
              <div key={level}>
                <h4 className="mb-3 text-center text-sm font-medium text-muted-foreground md:text-left">
                  {level}
                </h4>
                <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                  {skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant={levelVariants[level]}
                      className="cursor-default px-3 py-1.5 text-sm"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <h3 className="flex items-center justify-center gap-2 font-headline text-xl font-semibold md:justify-start">
              <Users className="h-5 w-5 text-accent" />
              Soft Skills
            </h3>
            <div className="flex flex-wrap justify-center gap-2 md:justify-start">
              {SOFT_SKILLS.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="cursor-default px-3 py-1.5 text-sm"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
