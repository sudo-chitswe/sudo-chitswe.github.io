import { CERTIFICATES_DATA } from '@/lib/data';
import { normalizeExternalUrl } from '@/lib/utils';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import { Button } from '@/themes/christmas/ui/button';

export default function ChristmasCertificates() {
  return (
    <section id="certificates" className="w-full py-16 md:py-24 bg-[#05160C] relative overflow-hidden border-b border-emerald-500/30">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <h2 className="font-christmas text-5xl sm:text-6xl text-red-500 dark:text-yellow-400 tracking-wide drop-shadow-[0_0_15px_rgba(212,36,38,0.4)]">
            Certifications &amp; Honors
          </h2>
        </div>

        <div className="mx-auto grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:max-w-6xl">
          {CERTIFICATES_DATA.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col justify-between rounded-2xl border border-emerald-500/30 bg-[#0C2A18]/90 backdrop-blur-md p-6 shadow-xl transition-colors hover:border-yellow-400/70 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-950 border border-emerald-500/40 text-yellow-400 group-hover:text-red-400 group-hover:border-red-400 transition-colors">
                    <Award className="h-6 w-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-emerald-950/60 border border-emerald-500/30 text-emerald-200 tabular-nums">
                    <Calendar className="h-3 w-3 text-yellow-400" />
                    {cert.year}
                  </span>
                </div>

                <div>
                  <h3 className="font-headline text-lg font-bold text-yellow-300">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono font-semibold text-emerald-300 mt-1">
                    {cert.issuer}
                  </p>
                </div>

                {cert.skills && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-emerald-500/20">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono bg-emerald-950/60 border border-emerald-500/30 text-emerald-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {cert.credentialUrl && (
                <div className="pt-4 mt-2">
                  <Button asChild size="sm" variant="outline" className="w-full text-xs rounded-xl border-emerald-500/40 bg-emerald-950/70 text-emerald-200 hover:text-yellow-300 hover:border-yellow-400">
                    <a href={normalizeExternalUrl(cert.credentialUrl)} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-1.5 h-3.5 w-3.5" /> Verify Credential
                    </a>
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
