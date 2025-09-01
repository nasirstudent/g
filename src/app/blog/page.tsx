import Link from 'next/link';
import Image from 'next/image';
import { posts } from '@/lib/data';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">
          ব্লগ ও নিউজ
        </h1>
        <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
          অনলাইন মার্কেটিং, ফ্রিল্যান্সিং, প্রযুক্তি এবং স্টার্টআপ জগতের সর্বশেষ আপডেট ও টিপস।
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Card key={post.id} className="flex flex-col overflow-hidden group">
            <Link href={`/blog/${post.slug}`} className="block">
              <Image
                src={post.image}
                alt={post.en.title}
                width={600}
                height={400}
                className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={post.en.title.split(' ').slice(0, 2).join(' ').toLowerCase()}
              />
            </Link>
            <CardHeader>
              <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.bn.title}</Link>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground text-sm line-clamp-4">
                {post.bn.excerpt}
              </p>
            </CardContent>
            <CardFooter>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href={`/blog/${post.slug}`}>
                  পড়া চালিয়ে যান <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
