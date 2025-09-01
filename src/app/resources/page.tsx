import Link from 'next/link';
import Image from 'next/image';
import { resources } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowUpRight } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">
          রিসোর্স ও টুলস
        </h1>
        <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
          আপনার ডিজিটাল যাত্রায় সহায়ক হবে এমন গুরুত্বপূর্ণ অনলাইন টুলস, প্ল্যাটফর্ম এবং শেখার লিঙ্কসমূহ।
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {resources.map((resource) => (
          <Card key={resource.id} className="group relative overflow-hidden hover:shadow-lg transition-shadow">
            <Link href="#" className="block">
              <CardHeader className="flex flex-row items-center gap-4">
                <Image
                  src={resource.image}
                  alt={resource.en.title}
                  width={60}
                  height={60}
                  className="rounded-lg border"
                  data-ai-hint={`${resource.slug} logo`}
                />
                <div>
                  <CardTitle className="font-headline text-lg">{resource.bn.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{resource.bn.description}</CardDescription>
              </CardContent>
              <div className="absolute top-4 right-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
