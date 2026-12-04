const photos = [
  { src: "/images/coffee-hero.jpg", alt: "Cups of freshly made coffee", caption: "Coffee, made with care" },
  { src: "/images/fresh-bakes.jpg", alt: "Fresh pastries arranged for serving", caption: "Something from the oven" },
  { src: "/images/cafe-interior.jpg", alt: "A welcoming cafe interior", caption: "A place to slow down" },
  { src: "/images/coffee-cup.jpg", alt: "A cup of coffee finished with latte art", caption: "Your usual, or something new" },
];

export default function PhotoGallery() {
  return (
    <section className="section gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section__heading">
          <div>
            <p className="eyebrow">A peek inside</p>
            <h2 id="gallery-title" className="section__title">Good things<br />happen here.</h2>
          </div>
          <p className="section__intro">
            Come by for a coffee, a fresh bake, or a little time to yourself.
          </p>
        </div>
        <div className="gallery__grid">
          {photos.map((photo) => (
            <figure className="gallery__item" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
