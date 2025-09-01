"use client";

import { useState } from 'react';
import { summarizeContent } from '@/ai/flows/summarize-content';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Sparkles, Terminal } from 'lucide-react';

interface ContentSummarizerProps {
  content: string;
}

export default function ContentSummarizer({ content }: ContentSummarizerProps) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSummarize = async () => {
    setIsLoading(true);
    setError('');
    setSummary('');

    try {
      const result = await summarizeContent({ content });
      if (result.summary) {
        setSummary(result.summary);
      } else {
        setError('Could not generate a summary.');
      }
    } catch (e) {
      console.error('Summarization failed:', e);
      setError('An error occurred while summarizing the content.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Button onClick={handleSummarize} disabled={isLoading} className="w-full sm:w-auto">
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            সংক্ষিপ্ত করা হচ্ছে...
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-4 w-4" />
            AI দিয়ে আর্টিকেলটি সংক্ষিপ্ত করুন
          </>
        )}
      </Button>

      {error && (
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {summary && (
        <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
          <AccordionItem value="item-1" className="border rounded-lg bg-secondary/30">
            <AccordionTrigger className="px-4 font-headline hover:no-underline">
              নিবন্ধটির সারসংক্ষেপ
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <p className="text-base text-muted-foreground">{summary}</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </div>
  );
}
