const links = [
  {
    number: "01",
    title: "Something good to eat",
    description: "Find your new favorite in our coffee and bakery menu.",
    href: "/menu/",
    label: "Browse the menu",
  },
  {
    number: "02",
    title: "A little about Bluebird",
    description: "Get to know the neighborhood cafe behind your daily cup.",
    href: "/our-story/",
    label: "Meet Bluebird",
  },
  {
    number: "03",
    title: "Your table is waiting",
    description: "Check our hours and find us in Vadaj, Ahmedabad.",
    href: "/visit/",
    label: "Plan your visit",
  },
];

export default function HomeLinks() {
  return (
    <section className="section home-links" aria-labelledby="home-links-title">
      <div className="wrap">
        <p className="eyebrow">Make yourself at home</p>
        <h2 id="home-links-title" className="section__title">A little more<br />Bluebird.</h2>
        <div className="home-links__grid">
          {links.map((link) => (
            <article className="home-links__card" key={link.number}>
              <span className="home-links__number">{link.number}</span>
              <h3>{link.title}</h3>
              <p>{link.description}</p>
              <a href={link.href}>{link.label} <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
