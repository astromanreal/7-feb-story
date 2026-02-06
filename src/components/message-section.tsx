import { Card, CardContent } from "@/components/ui/card";

export function MessageSection() {
  return (
    <section className="relative w-full overflow-hidden py-24 px-4 md:px-6 bg-gradient-to-b from-background to-secondary/20">
      <div className="container relative mx-auto flex items-center justify-center">
        <Card className="max-w-2xl bg-transparent border-border/50 shadow-2xl shadow-primary/10 animate-in fade-in-50 zoom-in-95 duration-1000">
          <CardContent className="p-8 md:p-16 text-center">
            <div className="font-handwriting text-4xl md:text-5xl space-y-8 leading-relaxed">
              <p>
                “I don’t know what the future holds,
                but I know one thing…
                I want you in it.”
              </p>
              <p className="text-3xl md:text-4xl">
                “Thank you for choosing me.
                Thank you for loving me.
                Thank you for being you.”
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
