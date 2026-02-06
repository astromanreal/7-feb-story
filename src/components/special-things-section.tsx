import { Check } from "lucide-react";

const bulletPoints = [
  "The way you listen",
  "The way you cry",
  "The way you stay",
];

export function LittleThingsSection() {
  return (
    <section className="relative w-full overflow-hidden bg-background py-20 px-4 md:px-6">
      <div className="container relative mx-auto text-center">
        <h2 className="font-headline text-4xl md:text-5xl tracking-tight">The Little Things I Notice</h2>
        <div className="mt-12 max-w-3xl mx-auto space-y-6 font-headline text-2xl md:text-3xl text-foreground/90">
            <p className="animate-in fade-in-0 slide-in-from-bottom-5" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
              “The way you care without saying much.”
            </p>
            
        </div>

        <div className="mt-16 max-w-md mx-auto space-y-4 text-left">
          {bulletPoints.map((point, index) => (
            <div
              key={index}
              className="flex items-center gap-4 animate-in fade-in-0 slide-in-from-bottom-5"
              style={{ animationDelay: `${1500 + index * 400}ms`, animationFillMode: 'both' }}
            >
              <Check className="h-6 w-6 text-primary" />
              <span className="text-lg text-foreground/80">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
