import { Card, CardContent } from "@/components/ui/card";
import { HeartParticles } from "./heart-particles";

const messages = [
  "You are not just my girlfriend.",
  "You are my comfort.",
  "My safe place.",
  "My favorite notification.",
];

export function MeaningSection() {
  return (
    <section className="relative w-full overflow-hidden py-20 px-4 md:px-6 flex items-center justify-center bg-background">
      <HeartParticles count={15} />
      <div className="container relative mx-auto text-center">
        <Card className="max-w-3xl mx-auto bg-card/60 backdrop-blur-sm border-primary/20 shadow-xl animate-in fade-in-50 zoom-in-90 duration-700">
          <CardContent className="p-8 md:p-12">
            <div className="space-y-4 font-headline text-2xl md:text-4xl text-foreground">
              {messages.map((msg, index) => (
                <p 
                  key={index}
                  className="animate-in fade-in-0 slide-in-from-bottom-5"
                  style={{ animationDelay: `${index * 300 + 300}ms`, animationFillMode: 'both' }}
                >
                  {msg}
                </p>
              ))}
               <p 
                  className="!mt-8 text-primary animate-in fade-in-0 slide-in-from-bottom-5 animate-heartbeat"
                  style={{ animationDelay: `${messages.length * 300 + 300}ms`, animationFillMode: 'both' }}
                >
                  ❤️
                </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
