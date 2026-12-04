import { site, today } from "@/data/site";

export default function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero__grid">
          <div className="hero__content">
            <p className="eyebrow hero__descriptor">{site.descriptor} · Ahmedabad</p>
            <h1 id="hero-title" className="hero__title">
              Good coffee,<br /><em>good mornings.</em>
            </h1>
            <p className="hero__copy">{site.tagline}</p>
            <div className="hero__actions">
              <a className="btn btn--coffee" href="/menu/">Explore the menu</a>
              <a className="btn btn--line" href="/visit/">Come on in</a>
            </div>
          </div>

          <div className="hero__visual">
            <img
              className="hero__image"
              src="/images/coffee-hero.jpg"
              alt="A freshly poured coffee on a cafe table"
              fetchPriority="high"
            />
            <p className="hero__stamp">Made with<br />a little love<span>Every day</span></p>
          </div>
        </div>
      </section>
      <aside className="today" aria-label="Today at Bluebird">
        <div className="wrap today__inner">
          <p className="today__label">On the board today</p>
          <ul className="today__list">
            {today.map((item) => (
              <li key={item.label}><strong>{item.label}:</strong> {item.value}</li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
