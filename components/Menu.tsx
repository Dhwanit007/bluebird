"use client";

import { useMemo, useState } from "react";
import { menu, site } from "@/data/site";

function price(n: number) {
  return `${site.currency}${n.toFixed(2)}`;
}

export default function Menu() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", ...menu.map((section) => section.title)];
  const normalizedQuery = query.trim().toLowerCase();

  const sections = useMemo(
    () =>
      menu
        .filter((section) => category === "All" || section.title === category)
        .map((section) => ({
          ...section,
          visibleItems: section.items.filter((item) =>
            `${item.name} ${item.note}`.toLowerCase().includes(normalizedQuery),
          ),
        }))
        .filter((section) => section.visibleItems.length > 0),
    [category, normalizedQuery],
  );

  return (
    <section className="section menu" aria-labelledby="menu-title">
      <div className="wrap">
        <div className="section__heading">
          <div>
            <p className="eyebrow">Good things, made fresh</p>
            <h1 id="menu-title" className="section__title">Made for your<br />daily ritual.</h1>
          </div>
          <p className="section__intro">
            Browse our coffee and bakery menu. Ask our team about ingredients
            and today’s availability.
          </p>
        </div>

        <div className="menu__tools">
          <div className="menu__filters" role="group" aria-label="Filter menu by category">
            {categories.map((item) => (
              <button
                key={item}
                className={`menu__filter${category === item ? " is-active" : ""}`}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="menu__search">
            <span>Search the menu</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try “latte” or “oat”"
            />
          </label>
        </div>

        <p className="menu__allergy-note">
          Have an allergy or dietary question? Please ask our team before
          ordering so we can confirm current ingredients and preparation.
        </p>

        {sections.length > 0 ? (
          <div className="menu__grid">
            {sections.map((section) => (
              <article key={section.title} className="menu__category">
                <img
                  className="menu__image"
                  src={section.image}
                  alt={section.imageAlt}
                  loading="lazy"
                />
                <div className="menu__content">
                  <h2 className="menu__category-title">
                    {section.title}
                    <span className="menu__category-count">
                      {section.visibleItems.length} {section.visibleItems.length === 1 ? "item" : "items"}
                    </span>
                  </h2>
                  <ul className="menu__list">
                    {section.visibleItems.map((item) => (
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
        ) : (
          <p className="menu__empty" role="status">
            No menu items match “{query}”. Try another search.
          </p>
        )}
        <p className="menu__footnote">
          Menu and prices may change. Please ask us about today’s single-origin brew.
        </p>
      </div>
    </section>
  );
}
