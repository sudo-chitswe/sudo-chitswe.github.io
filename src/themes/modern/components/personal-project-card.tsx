import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getProfileData } from '@/lib/data';
import Image from 'next/image';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { ExternalLink } from 'lucide-react';

type PersonalProjectCardProps = {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  imageUrl?: string;
};

export function PersonalProjectCard({
  title,
  description,
  technologies,
  githubUrl,
  demoUrl,
  imageUrl,
}: PersonalProjectCardProps) {
  const profile = getProfileData('modern');

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-xl font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        {imageUrl && (
          <div className="relative aspect-video w-full overflow-hidden rounded-md">
            <Image
              src={imageUrl}
              alt={`${title} by ${profile.name}`}
              fill
              className="object-cover"
            />
          </div>
        )}
        <CardDescription className="leading-relaxed">{description}</CardDescription>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
        <div className="flex gap-3">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} GitHub repository`}
            className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            <SiGithub size={16} />
            <span>Code</span>
          </a>
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live</span>
            </a>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
