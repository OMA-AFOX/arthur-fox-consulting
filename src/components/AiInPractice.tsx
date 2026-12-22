import { AI_IN_PRACTICE } from '../data/content';

export function AiInPractice() {
  return (
    <section id="ai-in-practice" className="band band-light-alt">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Internal AI in practice</span>
            <h2 className="section-title">
              What internal AI actually looks like inside a team.
            </h2>
          </div>
          <p className="section-lead">
            Instead of another chat window nobody opens, we wire focused agents and automations
            into the tools your team already lives in every day.
          </p>
        </div>

        <div className="ai-practice-grid reveal">
          {AI_IN_PRACTICE.map((card) => (
            <article key={card.num} className="ai-practice-card brk">
              <div className="ai-practice-card-top">
                <span className="mono ai-practice-num">{card.num}</span>
                <span className="mono ai-practice-tag">{card.tag}</span>
              </div>
              <h3 className="ai-practice-card-title">{card.title}</h3>
              <p className="ai-practice-card-summary">{card.summary}</p>
              <ul className="ai-practice-list">
                {card.examples.map((ex) => (
                  <li key={ex}>{ex}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
