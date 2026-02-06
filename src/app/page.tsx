import { LandingHero } from '@/components/landing-hero';
import { StorySection } from '@/components/story-section';
import { LittleThingsSection } from '@/components/special-things-section';
import { MeaningSection } from '@/components/meaning-section';
import { JourneySection } from '@/components/journey-section';
import { MessageSection } from '@/components/message-section';
import { SurpriseSection } from '@/components/surprise-section';
import { PromiseSection } from '@/components/promise-section';
import { UnsaidThingsSection } from '@/components/unsaid-things-section';
import { ChooseYouSection } from '@/components/choose-you-section';

export default function Home() {
  return (
    <main className="flex w-full flex-col items-center justify-center overflow-x-hidden">
      <LandingHero />
      <StorySection />
      <JourneySection />
      <MeaningSection />
      <LittleThingsSection />
      <UnsaidThingsSection />
      <MessageSection />
      <ChooseYouSection />
      <SurpriseSection />
      <PromiseSection />
    </main>
  );
}
