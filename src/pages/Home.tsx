import { Hero } from "./home/Hero";
import { Ticker } from "./home/Ticker";
import { Examples } from "./home/Examples";
import { Commands } from "./home/Commands";
import { Playground } from "./home/Playground";
import { Checks } from "./home/Checks";
import { Numbers } from "./home/Numbers";
import { Tools } from "./home/Tools";
import { ReviewSection } from "./home/ReviewSection";
import { Install } from "./home/Install";
import { Faq } from "./home/Faq";

export default function Home({ onSection }: { onSection: (id: string) => void }) {
  return (
    <>
      <Hero onSection={onSection} />
      <Ticker />
      <Examples />
      <Commands />
      <Playground />
      <Checks />
      <Numbers />
      <Tools />
      <ReviewSection />
      <Install />
      <Faq />
    </>
  );
}
