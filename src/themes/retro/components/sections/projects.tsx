'use client';

import { COMPANY_PROJECTS_DATA, PERSONAL_PROJECTS_DATA } from '@/lib/data';
import { ProjectCard } from '@/themes/retro/components/project-card';
import { PersonalProjectCard } from '@/themes/retro/components/personal-project-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/themes/retro/ui/tabs';

export default function Projects() {
  return (
    <section id="projects" className="w-full bg-card py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="space-y-2 mb-8">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-neon-cyan retro-glow uppercase">
              FEATURED PROJECTS
            </h2>
          </div>
        </div>

        <Tabs defaultValue="all" className="mt-4 flex flex-col items-center">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="all">All ({COMPANY_PROJECTS_DATA.length + PERSONAL_PROJECTS_DATA.length})</TabsTrigger>
            <TabsTrigger value="company">Company ({COMPANY_PROJECTS_DATA.length})</TabsTrigger>
            <TabsTrigger value="personal">Hobby ({PERSONAL_PROJECTS_DATA.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="w-full">
            <div className="mx-auto mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:max-w-5xl">
              {COMPANY_PROJECTS_DATA.map((project) => (
                <ProjectCard
                  key={project.id}
                  title={project.title}
                  description={project.description}
                  technologies={project.technologies}
                  imageUrlId={project.imageUrlId}
                  startDate={project.startDate}
                  endDate={project.endDate}
                />
              ))}
              {PERSONAL_PROJECTS_DATA.map((project) => (
                <PersonalProjectCard
                  key={project.id}
                  title={project.title}
                  description={project.description}
                  technologies={project.technologies}
                  githubUrl={project.githubUrl}
                  demoUrl={project.demoUrl}
                  imageUrl={project.imageUrl}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="company" className="w-full">
            <div className="mx-auto mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:max-w-5xl">
              {COMPANY_PROJECTS_DATA.map((project) => (
                <ProjectCard
                  key={project.id}
                  title={project.title}
                  description={project.description}
                  technologies={project.technologies}
                  imageUrlId={project.imageUrlId}
                  startDate={project.startDate}
                  endDate={project.endDate}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="personal" className="w-full">
            <div className="mx-auto mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:max-w-5xl">
              {PERSONAL_PROJECTS_DATA.map((project) => (
                <PersonalProjectCard
                  key={project.id}
                  title={project.title}
                  description={project.description}
                  technologies={project.technologies}
                  githubUrl={project.githubUrl}
                  demoUrl={project.demoUrl}
                  imageUrl={project.imageUrl}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
