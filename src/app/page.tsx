import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Briefcase, GraduationCap, HeartPulse, Clapperboard, ShoppingCart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { sectors, jobs, posts } from '@/lib/data';
import NewsletterSignup from '@/components/newsletter-signup';

const iconMap: { [key: string]: React.ElementType } = {
  freelancing: Briefcase,
  'online-education': GraduationCap,
  telemedicine: HeartPulse,
  'ott-entertainment': Clapperboard,
  'e-commerce': ShoppingCart,
};

export default function Home() {
  const featuredSectors = sectors.slice(0, 5);
  const featuredJobs = jobs.slice(0, 4);
  const featuredPosts = posts.slice(0, 3);

  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40 flex items-center justify-center text-center bg-primary/10">
          <div className="container px-4 md:px-6 z-10">
            <div className="max-w-3xl mx-auto space-y-4">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary-foreground bg-primary/80 rounded-lg p-4">
                অনলাইন কাজ, শিক্ষা ও ব্যবসার সবকিছু এক জায়গায়।
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
                শেখো, আয় করো, এগিয়ে যাও অনলাইনের জগতে। বাংলাদেশের শিক্ষিত যুবক ও উদ্যোক্তাদের জন্য একটি পূর্ণাঙ্গ গাইড।
              </p>
              <div className="flex justify-center">
                <Button asChild size="lg" className="font-bold">
                  <Link href="#sectors">আরও জানুন</Link>
                </Button>
              </div>
            </div>
          </div>
          <Image
            src="https://picsum.photos/1920/1080"
            alt="Digital Bangladesh Lifestyle"
            fill
            className="object-cover"
            priority
            data-ai-hint="digital lifestyle technology"
          />
           <div className="absolute inset-0 bg-black/50" />
        </section>

        <section id="sectors" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">Featured Sectors</h2>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Explore the most promising digital sectors in Bangladesh for career and business growth.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {featuredSectors.map((sector) => {
                const Icon = iconMap[sector.slug] || Briefcase;
                return (
                  <Card key={sector.id} className="flex flex-col transition-transform transform hover:-translate-y-2 hover:shadow-xl">
                    <CardHeader className="items-center">
                      <div className="bg-accent/20 p-4 rounded-full">
                        <Icon className="w-8 h-8 text-accent" />
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow text-center">
                      <CardTitle className="font-headline text-lg">{sector.bn.title}</CardTitle>
                      <CardDescription className="mt-2 text-sm">{sector.bn.shortDescription}</CardDescription>
                    </CardContent>
                    <CardFooter className="justify-center">
                      <Button variant="ghost" asChild className="text-accent hover:text-accent">
                        <Link href={`/sectors/${sector.slug}`}>Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
            <div className="text-center mt-12">
              <Button asChild>
                <Link href="/sectors">View All Sectors</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">Recent Job Opportunities</h2>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Find your next career move in the booming digital landscape of Bangladesh.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {featuredJobs.map((job) => (
                <Card key={job.id} className="transition-shadow hover:shadow-lg">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-headline font-semibold">{job.bn.title}</h3>
                      <p className="text-sm text-muted-foreground">{job.bn.company}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {job.bn.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                      </div>
                    </div>
                    <Button variant="outline" asChild>
                      <Link href="#">Apply</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">Blog & News</h2>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Stay updated with the latest trends, tips, and news in the digital world.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden flex flex-col group">
                  <Link href={`/blog/${post.slug}`} className="block">
                    <Image
                      src={post.image}
                      alt={post.en.title}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={post.en.title.split(' ').slice(0, 2).join(' ').toLowerCase()}
                    />
                  </Link>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.bn.title}</Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground text-sm line-clamp-3">{post.bn.excerpt}</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="link" asChild className="p-0 text-primary">
                      <Link href={`/blog/${post.slug}`}>
                        পড়া চালিয়ে যান <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button asChild>
                <Link href="/blog">Visit Blog</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <NewsletterSignup />
          </div>
        </section>
      </main>
    </div>
  );
}
