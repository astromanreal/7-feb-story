import { Card } from "@/components/ui/card";
import { Heart } from "lucide-react";

const timelineEvents = [
  { date: "Feb", description: "First chats, shy talks" },
  { date: "April", description: "Late night conversations" },
  { date: "July", description: "Fights but stronger bond" },
  { date: "Oct", description: "Understanding each other deeply" },
  { date: "Feb", description: "One year of us 🥹" },
];

export function JourneySection() {
  return (
    <section className="relative w-full overflow-hidden bg-secondary/30 py-20 px-4 md:px-6">
      <div className="container relative mx-auto text-center">
        <h2 className="font-headline text-4xl md:text-5xl tracking-tight">Our One Year Journey</h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
          A timeline of our love story, one moment at a time.
        </p>
        <div className="relative mt-16 w-full max-w-md mx-auto">
          {/* Vertical line */}
          <div className="absolute left-3 top-0 h-full w-0.5 bg-border" />
          <div className="space-y-8">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative flex items-start pl-10">
                {/* Icon */}
                <div className="absolute left-0 top-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-primary shrink-0">
                  <Heart className="h-3 w-3 text-primary-foreground fill-primary-foreground" />
                </div>
                {/* Content */}
                <Card 
                  className="w-full p-4 text-left shadow-lg animate-in fade-in-0 slide-in-from-left-10 duration-700"
                  style={{ animationDelay: `${index * 200}ms`, animationFillMode: 'both' }}
                >
                  <p className="font-bold font-headline text-lg text-primary">{event.date}</p>
                  <p className="text-muted-foreground">{event.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
