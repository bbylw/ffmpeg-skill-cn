import { FAQS } from "../../lib/data";
import { InlineText } from "../../components/InlineText";

export function Faq() {
  return (
    <section className="section section--faq" id="faq">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">09 / 常见问题</p>
          <h2 className="section-title">你可能还想问。</h2>
        </div>
        <div className="faq" data-reveal>
          {FAQS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>
                <InlineText text={item.a} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
