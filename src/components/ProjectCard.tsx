import type { SecondaryProject } from '../data/content';

/** Small picture card, used for "More shipped work" and the experiments page */
export function ProjectCard({ item }: { item: Omit<SecondaryProject, 'category'> }) {
  const content = (
    <>
      <div className="sec-thumb-wrap">
        <img
          src={`${import.meta.env.BASE_URL}${item.image}`}
          alt={item.name}
          className="sec-thumb"
          loading="lazy"
        />
        <span className="sec-sheen" aria-hidden="true" />
      </div>
      <div className="sec-info">
        <div className="sec-top">
          <span className="sec-name">
            {item.name}
            {item.url ? <span className="sec-arrow">{'\u00a0'}↗</span> : null}
          </span>
        </div>
        <p className="sec-desc">{item.description}</p>
        <div className="mono sec-outcome">{item.outcome}</div>
      </div>
    </>
  );

  return item.url ? (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="sec-card sec-card-link">
      {content}
    </a>
  ) : (
    <div className="sec-card">{content}</div>
  );
}
