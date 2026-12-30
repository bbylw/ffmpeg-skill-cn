import { FAQS } from "../lib/data";
import { InlineText } from "../components/InlineText";
import { StudioHero } from "./home/StudioHero";
import { FilmGallery } from "./home/FilmGallery";
import { CommandsDeck } from "./home/CommandsDeck";
import { MixConsole } from "./home/MixConsole";
import { VerifyDesk } from "./home/VerifyDesk";
import { BenchBoard } from "./home/BenchBoard";
import { ToolIndex } from "./home/ToolIndex";
import { SetupDeck } from "./home/SetupDeck";

export default function Home({ onSection }: { onSection: (id: string) => void }) {
  return (
    <>
      <StudioHero onSection={onSection} />
      <FilmGallery />
      <CommandsDeck />
      <MixConsole />
      <VerifyDesk />
      <BenchBoard />
      <ToolIndex />
      <SetupDeck />

      <section className="cr-section cr-section--faq" id="faq">
        <div className="wrap">
          <div className="cr-section-head" data-reveal>
            <div className="cr-eyebrow-row">
              <span className="cr-eyebrow-idx mono">08</span>
              <span className="cr-eyebrow mono">QUESTIONS &amp; ANSWERS</span>
            </div>
            <h2 className="cr-h2">你可能还想问。</h2>
          </div>
          <div className="cr-faq" data-reveal>
            {FAQS.map((item, i) => (
              <details key={item.q} className="cr-faq-item">
                <summary>
                  <span className="mono cr-faq-no">{String(i + 1).padStart(2, "0")}</span>
                  <span>{item.q}</span>
                </summary>
                <p>
                  <InlineText text={item.a} />
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
