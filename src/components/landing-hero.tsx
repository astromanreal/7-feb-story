"use client";

import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeartParticles } from '@/components/heart-particles';

export function LandingHero() {
  const handleScroll = () => {
    const storySection = document.getElementById('story');
    if (storySection) {
      storySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header id="home" className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-background via-rose-50/20 to-secondary/20">
      <HeartParticles count={25} />
      <div className="z-10 text-center flex flex-col items-center gap-4 p-4 animate-in fade-in slide-in-from-top-10 duration-1000">
        <h1 className="font-headline text-4xl md:text-6xl tracking-tight text-foreground">
          Hi Love <Heart className="inline-block text-primary fill-primary -rotate-12 transform-gpu transition-transform hover:scale-125" />
        </h1>
        <p className="max-w-xl text-lg text-foreground/80">
          This website exists because you exist.
        </p>
        <div className="mt-4 text-muted-foreground">
          <p>7 February – the day two strangers exchanged Instagram…</p>
          <p>and unknowingly exchanged hearts too.</p>
        </div>
        <Button size="lg" onClick={handleScroll} className="mt-8 animate-heartbeat shadow-lg hover:shadow-primary/30 transition-shadow">
          Start Our Story &rarr;
        </Button>
      </div>
    </header>
  );
}
