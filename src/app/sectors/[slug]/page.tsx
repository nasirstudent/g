import { sectors } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle, ArrowRight } from 'lucide-react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';

export async function generateStaticParams() {
  return sectors.map((sector) => ({
    slug: sector.slug,
  }));
}

export default function SectorDetailPage({ params }: { params: { slug: string } }) {
  const sector = sectors.find((s) => s.slug === params.slug);

  if (!sector) {
    notFound();
  }

  const { bn: content, image } = sector;

  return (
    <div>
      <section className="relative h-64 md:h-80 w-full">
        <Image
          src={image}
          alt={content.title}
          fill
          className="object-cover"
          data-ai-hint={`${params.slug} technology`}
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white font-headline tracking-tight text-center">
            {content.title}
          </h1>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="max-w-4xl mx-auto">
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 font-headline">Overview</h2>
            <p className="text-lg text-muted-foreground">{content.overview}</p>
          </section>

          {content.benefits && content.benefits.length > 0 && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6 font-headline text-center">Benefits</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {content.benefits.map((benefit, index) => (
                  <Card key={index} className="text-center bg-secondary/50">
                    <CardContent className="p-6">
                        <CheckCircle className="h-8 w-8 text-accent mx-auto mb-3"/>
                        <p className="font-semibold">{benefit}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {content.subCategories && content.subCategories.length > 0 && (
            <section>
              <h2 className="text-3xl font-bold mb-6 font-headline text-center">Services & Opportunities</h2>
              <div className="grid grid-cols-1 gap-6">
                {content.subCategories.map((sub, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="font-headline">{sub.title}</CardTitle>
                        <p className="text-muted-foreground">{sub.description}</p>
                      </div>
                      <Button asChild variant="outline">
                        <Link href={sub.link}>
                          শিখতে শুরু করুন <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
