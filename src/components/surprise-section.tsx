"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { ExplodingHearts } from '@/components/exploding-hearts';

export function SurpriseSection() {
  const [isExploded, setIsExploded] = useState(false);

  return (
    <section className="w-full py-24 px-4 md:px-6 bg-background">
      <div className="container mx-auto text-center flex flex-col items-center justify-center min-h-[300px]">
        {!isExploded ? (
          <div className="animate-in fade-in-50 zoom-in-95 duration-1000">
            <Button 
              size="lg" 
              onClick={() => setIsExploded(true)}
              className="px-8 py-8 text-lg font-headline shadow-lg hover:shadow-primary/40 transition-shadow animate-heartbeat"
            >
              Tap to See How Much I Love You <Heart className="ml-2 fill-current" />
            </Button>
          </div>
        ) : (
          <div className="relative w-full h-64 flex items-center justify-center">
            {/* The main big heart that appears and beats */}
            <div className="absolute animate-in fade-in-0 scale-in-95 duration-1000">
                <Heart className="w-48 h-48 text-primary fill-primary/80 animate-big-heart-beat" />
            </div>

            {/* The exploding hearts effect, triggered after a short delay */}
            <div className="absolute inset-0">
                <div className="animate-in fade-in-0" style={{ animationDelay: '800ms' }}>
                    <ExplodingHearts count={60} />
                </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
