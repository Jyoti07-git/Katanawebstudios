import { work } from "@/lib/site";

type WorkItem = (typeof work)[number];

export function WorkCard({ item, index = 0 }: { item: WorkItem; index?: number }) {
  return (
    <article className={`work-card work-card--${item.type}`}>
      <div className="work-card__visual">
        <span className="work-card__number">0{index + 1}</span>
        <div className="work-card__mockup">
          <div className="preview-browser">
            <span />
            <span />
            <span />
          </div>
          <div className="preview-content">
            <span className="preview-brand">{item.client}</span>
            <span className="preview-kicker">{item.category.split(" · ")[0]}</span>
            <strong>{item.title}</strong>
            <span className="preview-action">Explore <b>↗</b></span>
          </div>
          <div className="preview-art" aria-hidden="true">
            <span />
            <i />
          </div>
        </div>
      </div>
      <div className="work-card__copy">
        <p className="eyebrow">{item.category}</p>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <a
          href={item.url}
          className="text-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          View project <span>↗</span>
        </a>
      </div>
    </article>
  );
}
