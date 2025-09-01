import Link from 'next/link';
import { sectors } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Briefcase, Clapperboard, GraduationCap, HeartPulse, ShoppingCart } from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
  freelancing: Briefcase,
  'online-education': GraduationCap,
  'e-commerce': ShoppingCart,
  telemedicine: HeartPulse,
  'ott-entertainment': Clapperboard,
};

export default function SectorsPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">
          ডিজিটাল সেক্টরসমূহ
        </h1>
        <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
          বাংলাদেশের ডিজিটাল অর্থনীতির প্রধান খাতগুলো সম্পর্কে জানুন এবং আপনার সম্ভাবনাগুলো আবিষ্কার করুন।
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {sectors.map((sector) => {
          const Icon = iconMap[sector.slug] || Briefcase;
          return (
            <Card key={sector.id} className="flex flex-col transition-transform transform hover:-translate-y-2 hover:shadow-xl">
              <CardHeader className="items-center text-center">
                <div className="bg-accent/20 p-4 rounded-full mb-4">
                  <Icon className="h-10 w-10 text-accent" />
                </div>
                <CardTitle className="font-headline text-2xl">{sector.bn.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow text-center">
                <CardDescription>{sector.bn.shortDescription}</CardDescription>
              </CardContent>
              <CardFooter className="justify-center">
                <Button asChild variant="secondary">
                  <Link href={`/sectors/${sector.slug}`}>
                    বিস্তারিত দেখুন <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
