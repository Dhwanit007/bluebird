import { menu, site } from "@/data/site";

function price(n: number) {
  return `${site.currency}${n.toFixed(2)}`;
}

export default function Menu() {
  return (
    <section id="menu" className="section menu" aria-labelledby="menu-title">
      <div className="wrap">
        <div className="section__heading">
          <div>
            <p className="eyebrow">Good things, made fresh</p>
            <h2 id="menu-title" className="section__title">Made for your<br />daily ritual.</h2>
          </div>
          <p className="section__intro">
            Thoughtfully sourced coffee, baked-from-scratch treats, and little
            moments worth slowing down for.
          </p>
        </div>

        <div className="menu__grid">
          {menu.map((section) => (
            <article key={section.title} className="menu__category">
              <img className="menu__image" src={section.image} alt={section.imageAlt} loading="lazy" />
              <div className="menu__content">
                <h3 className="menu__category-title">
                  {section.title}
                  <span className="menu__category-count">{section.items.length} favorites</span>
                </h3>
                <ul className="menu__list">
                  {section.items.map((item) => (
                    <li key={item.name} className="menu__item">
                      <span className="menu__name">{item.name}</span>
                      <span className="menu__price">{price(item.price)}</span>
                      <p className="menu__note">{item.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="menu__footnote">Oat and almond milk available · Ask us about today’s single-origin brew.</p>
      </div>
    </section>
  );
}
