import { Card, CardContent } from "@/components/ui/card";
import { HeartParticles } from "./heart-particles";

const messages = [
  "I don’t say it every day…",
  "But I’m proud of you.",
  "I believe in you.",
  "And I’m grateful that you’re mine.",
];

export function UnsaidThingsSection() {
  return (
    <section className="relative w-full overflow-hidden py-20 px-4 md:px-6 bg-secondary/20">
      <HeartParticles count={15} />
      <div className="container relative mx-auto text-center">
        <h2 className="font-headline text-4xl md:text-5xl tracking-tight">Things I Don’t Say Enough</h2>
        <Card className="mt-12 max-w-2xl mx-auto bg-card/60 backdrop-blur-sm border-primary/20 shadow-xl animate-in fade-in-50 zoom-in-90 duration-700">
          <CardContent className="p-8 md:p-12">
            <div className="space-y-6 font-headline text-2xl md:text-3xl text-foreground">
              {messages.map((msg, index) => (
                <p
                  key={index}
                  className="animate-in fade-in-0 slide-in-from-bottom-5"
                  style={{ animationDelay: `${index * 400 + 500}ms`, animationFillMode: 'both' }}
                >
                  {msg}
                </p>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
