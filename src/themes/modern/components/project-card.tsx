import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { getProfileData } from '@/lib/data';

type ProjectCardProps = {
  title: string;
  description: string;
  technologies: string[];
  imageUrlId?: string;
  startDate?: string;
  endDate?: string;
};

const getImageById = (id?: string): ImagePlaceholder | undefined => {
  if (!id) return undefined;
  return PlaceHolderImages.find((img) => img.id === id);
};

export function ProjectCard({ title, description, technologies, imageUrlId, startDate, endDate }: ProjectCardProps) {
  const image = getImageById(imageUrlId);
  const profile = getProfileData('modern');

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-xl font-semibold">{title}</CardTitle>
        {(startDate || endDate) && (
          <p className="text-sm text-muted-foreground tabular-nums">
            {startDate} - {endDate}
          </p>
        )}
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        {image?.imageUrl && (
          <div className="relative aspect-video w-full overflow-hidden rounded-md">
            <Image
              src={image.imageUrl}
              alt={`${title} by ${profile.name}`}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        )}
        <CardDescription className="leading-relaxed">{description}</CardDescription>
      </CardContent>
      <CardFooter>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
