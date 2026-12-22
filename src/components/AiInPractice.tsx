import { AI_IN_PRACTICE } from '../data/content';

export function AiInPractice() {
  return (
    <div className="ai-practice-panel brk brk-dark reveal">
      <div className="ai-practice-header">
        <div>
          <span className="eyebrow eyebrow-dark">What internal AI looks like in practice</span>
          <h3 className="ai-practice-title">
            Practical systems built around how your team already works.
          </h3>
        </div>
        <span className="mono ai-practice-badge">LIVE WORKFLOWS · TEAM-OWNED</span>
      </div>

      <div className="ai-practice-grid">
        {AI_IN_PRACTICE.map((card) => (
          <article key={card.num} className="ai-practice-card">
            <div className="ai-practice-card-top">
              <span className="mono ai-practice-num">{card.num}</span>
              <span className="mono ai-practice-tag">{card.tag}</span>
            </div>
            <h4 className="ai-practice-card-title">{card.title}</h4>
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
  );
}
