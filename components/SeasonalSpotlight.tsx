import { today } from "@/data/site";

const seasonal = today.find((item) => item.label === "Seasonal");

export default function SeasonalSpotlight() {
  if (!seasonal) return null;

  return (
    <section className="seasonal section" aria-labelledby="seasonal-title">
      <div className="wrap seasonal__inner">
        <div className="seasonal__copy">
          <p className="eyebrow">A little something seasonal</p>
          <h2 id="seasonal-title" className="seasonal__title">{seasonal.value}</h2>
          <p>Ask us what’s on the board today.</p>
          <a className="btn btn--line" href="/menu/">See the full menu</a>
        </div>
        <img
          className="seasonal__image"
          src="/images/coffee-cup.jpg"
          alt="A freshly prepared coffee topped with latte art"
          loading="lazy"
        />
      </div>
    </section>
  );
}
