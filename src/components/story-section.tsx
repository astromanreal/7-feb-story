import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { HeartParticles } from "./heart-particles";

export function StorySection() {
  const coupleImage = PlaceHolderImages.find(img => img.id === 'couple-silhouette');

  return (
    <section id="story" className="relative w-full overflow-hidden bg-secondary/20 py-20 px-4 md:px-6">
      <HeartParticles count={15} />
      <div className="container relative mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-in fade-in-50 slide-in-from-left-10 duration-700">
          {coupleImage && (
             <div className="w-full max-w-sm mx-auto rounded-lg overflow-hidden shadow-2xl shadow-secondary/50">
              <Image
                src={coupleImage.imageUrl}
                alt={coupleImage.description}
                width={600}
                height={800}
                className="w-full h-full object-cover"
                data-ai-hint={coupleImage.imageHint}
              />
            </div>
          )}
        </div>
        <div className="text-center md:text-left animate-in fade-in-50 slide-in-from-right-10 duration-700">
            <div className="inline-block">
                <p className="font-headline text-3xl md:text-4xl tracking-tight overflow-hidden whitespace-nowrap border-r-4 border-r-primary pr-2 animate-typing">
                    7 February. No big plan.
                </p>
            </div>
            <p className="mt-4 text-lg text-muted-foreground animate-in fade-in-0 duration-500" style={{animationDelay: '3s'}}>Just an Instagram exchange.</p>
            <p className="mt-2 text-lg text-muted-foreground animate-in fade-in-0 duration-500" style={{animationDelay: '3.5s'}}>But something felt… different.</p>
            
            <p className="mt-12 font-headline text-2xl md:text-3xl text-primary animate-in fade-in-0 duration-700" style={{animationDelay: '4.5s'}}>
            One year later,
            I’m still smiling because of you.
            </p>
        </div>
      </div>
    </section>
  );
}
