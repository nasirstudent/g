import { posts } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Calendar, User } from 'lucide-react';
import ContentSummarizer from '@/components/content-summarizer';

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const { bn: content, image } = post;
  const postDate = new Date().toLocaleDateString('bn-BD', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article>
      <header className="relative h-80 md:h-96 w-full">
        <Image
          src={image}
          alt={content.title!}
          fill
          className="object-cover"
          priority
          data-ai-hint={content.title!.split(' ').slice(0, 2).join(' ').toLowerCase()}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
            <div className="container mx-auto">
                <h1 className="text-3xl md:text-5xl font-bold text-white font-headline tracking-tight max-w-4xl">
                    {content.title}
                </h1>
                <div className="mt-4 flex items-center space-x-4 text-sm text-gray-300">
                    <div className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>ডিজিটাল হাব টিম</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>{postDate}</span>
                    </div>
                </div>
            </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <ContentSummarizer content={content.content!} />
            </div>

            <div className="prose prose-lg max-w-none text-foreground prose-headings:font-headline prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary hover:prose-a:text-primary/80">
                <p>{content.content}</p>
            </div>
        </div>
      </div>
    </article>
  );
}
