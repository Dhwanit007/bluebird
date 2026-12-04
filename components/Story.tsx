export default function Story() {
  return (
    <section className="section story" aria-labelledby="story-title">
      <div className="wrap story__grid">
        <div className="story__visual">
          <img
            className="story__image"
            src="/images/cafe-interior.jpg"
            alt="A welcoming neighborhood cafe ready for the morning"
            loading="lazy"
          />
          <p className="story__photo-note">A neighborhood place to pause</p>
        </div>

        <div>
          <p className="eyebrow">A little about us</p>
          <h2 id="story-title" className="story__statement">
            Neighbors first.<br />Coffee people always.
          </h2>
          <p className="story__body">
            Bluebird is a neighborhood coffee bar and bakery made for the
            everyday moments: a first cup, a fresh pastry, or a familiar face
            behind the counter. Come as you are and stay for a little while.
          </p>
          <a className="btn btn--coffee story__link" href="/visit/">Come say hello</a>
        </div>
      </div>
    </section>
  );
}
