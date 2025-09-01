"use client";

import { useLanguage } from "@/contexts/language-context";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

export default function NewsletterSignup() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="flex justify-center mb-4">
        <div className="bg-primary-foreground/20 p-3 rounded-full">
          <Mail className="h-8 w-8 text-background" />
        </div>
      </div>
      <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
        {t.newsletter.title}
      </h2>
      <p className="mt-4 text-primary-foreground/80">
        {t.newsletter.description}
      </p>
      <form className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
        <Input
          type="email"
          placeholder={t.newsletter.placeholder}
          className="flex-1 text-foreground"
          aria-label="Email for newsletter"
        />
        <Button type="submit" variant="accent">
          {t.newsletter.button}
        </Button>
      </form>
    </div>
  );
}
