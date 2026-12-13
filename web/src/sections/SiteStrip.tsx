import { siteSlug, websites } from '../data/projects';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { STACKED } from '../motion/gsap';

// The first thing under the intro is the work itself: a row of the sites you can swipe or scroll along. Each tile
// leads to its card (on wide screens the cards are a pinned deck, so the tiles lead to the start of the deck).
export function SiteStrip() {
  const deck = useMediaQuery(STACKED);

  return (
    <section className="sitestrip" aria-label="Recent websites">
      <div className="container sitestrip__head">
        <span className="sitestrip__label">{'// recent websites'}</span>
        <a href="#websites" className="sitestrip__all">
          see all {websites.length} <span aria-hidden="true">↓</span>
        </a>
      </div>
      <ul className="sitestrip__row">
        {websites.map((w) => (
          <li key={w.title} className="sitestrip__item">
            <a className="sitestrip__tile" href={deck ? '#websites' : `#site-${siteSlug(w.title)}`}>
              <img src={w.poster} alt="" width={960} height={600} loading="lazy" decoding="async" />
              <span className="sitestrip__name">{w.title.split(' — ')[0]}</span>
              <span className="sitestrip__tag">{w.tag}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
