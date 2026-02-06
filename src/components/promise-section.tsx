import { Heart, Star } from "lucide-react";

export function PromiseSection() {
  return (
    <footer className="relative w-full overflow-hidden py-16 px-4 md:px-6 bg-secondary/30 text-center">
      <div className="container relative mx-auto space-y-6 animate-in fade-in-50 duration-1000">
        <p className="font-headline text-3xl md:text-4xl text-foreground">
          This website is just code.
        </p>
        <p className="font-headline text-4xl md:text-5xl text-primary">
          But my love for you is real.
        </p>
        <p className="!mt-12 text-2xl md:text-3xl font-headline flex items-center justify-center gap-3">
          Happy 1 Year, My Love <Star className="text-yellow-400 fill-yellow-400" />
        </p>
        <div className="!mt-24 pt-8 border-t border-border/50 text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            Made with ❤️ by your boyfriend
          </p>
          <p className="mt-2 text-sm">7 February – Forever</p>
        </div>
      </div>
    </footer>
  );
}
