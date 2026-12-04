import { facts } from "@/data/site";

export default function Story() {
  return (
    <section id="story" className="section story" aria-labelledby="story-title">
      <div className="wrap story__grid">
        <div className="story__visual">
          <img
            className="story__image"
            src="/images/cafe-interior.jpg"
            alt="A welcoming neighborhood cafe ready for the morning"
            loading="lazy"
          />
          <p className="story__photo-note">Your corner of Mill Street</p>
        </div>

        <div>
          <p className="eyebrow">A little about us</p>
          <h2 id="story-title" className="story__statement">
            Neighbors first.<br />Coffee people always.
          </h2>
          <p className="story__body">
            Bluebird started with one espresso machine in a bakery doorway.
            These days, we still buy small lots, roast them ourselves, and
            bake before the doors open. Fresh is the only trick we know.
          </p>
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.term} className="facts__row">
                <dt>{f.term}</dt>
                <dd>{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
