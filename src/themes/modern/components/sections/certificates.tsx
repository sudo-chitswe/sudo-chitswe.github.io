import { CERTIFICATES_DATA } from '@/lib/data';
import { normalizeExternalUrl } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, CheckCircle2, Calendar, ExternalLink } from 'lucide-react';

export default function Certificates() {
  return (
    <section id="certificates" className="w-full bg-muted/50 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center">
          <h2 className="font-headline text-3xl font-semibold tracking-tight sm:text-4xl">
            Certificates
          </h2>
        </div>

        <div className="mx-auto mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:max-w-6xl">
          {CERTIFICATES_DATA.map((cert) => (
            <Card
              key={cert.id}
              className="group relative flex flex-col justify-between overflow-hidden border border-border/60 bg-card transition-shadow duration-200 hover:shadow-lg"
            >
              <CardHeader className="space-y-3 pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Award className="h-5 w-5" />
                  </div>
                  <Badge variant="outline" className="flex items-center gap-1 text-xs tabular-nums">
                    <Calendar className="h-3 w-3" />
                    {cert.year}
                  </Badge>
                </div>
                <div>
                  <CardTitle className="font-headline text-lg font-semibold tracking-tight">
                    {cert.title}
                  </CardTitle>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {cert.issuer}
                  </p>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 pt-0">
                <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                  {cert.description}
                </CardDescription>

                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs font-normal">
                      {skill}
                    </Badge>
                  ))}
                </div>

                {cert.credentialUrl && cert.credentialUrl.trim() !== '' && (
                  <div className="pt-1">
                    <a
                      href={normalizeExternalUrl(cert.credentialUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
