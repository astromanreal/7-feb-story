import { HeartParticles } from "./heart-particles";

const messages = [
  "If I had to meet you again…",
  "I would still choose you.",
  "In every lifetime.",
  "In every version of me.",
];

export function ChooseYouSection() {
  return (
    <section className="relative w-full overflow-hidden py-20 px-4 md:px-6 flex items-center justify-center bg-background">
      <HeartParticles count={25} />
      <div className="container relative mx-auto text-center">
        <div className="max-w-3xl mx-auto space-y-4 font-headline text-3xl md:text-5xl text-foreground">
          {messages.map((msg, index) => (
            <p
              key={index}
              className="animate-in fade-in-0 slide-in-from-bottom-5"
              style={{ animationDelay: `${index * 500 + 300}ms`, animationFillMode: 'both' }}
            >
              {msg}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
