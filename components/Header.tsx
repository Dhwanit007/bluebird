import { site } from "@/data/site";

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header__inner">
        <a href="/" className="header__brand" aria-label={`${site.name} home`}>
          {site.name}<span>.</span>
        </a>
        <nav aria-label="Main" className="header__nav">
          <a href="/menu/">Menu</a>
          <a href="/our-story/">Our story</a>
          <a className="header__cta" href="/visit/">Find us</a>
        </nav>
        <details className="header__mobile">
          <summary aria-label="Open navigation">Explore</summary>
          <nav aria-label="Mobile main">
            <a href="/menu/">Menu</a>
            <a href="/our-story/">Our story</a>
            <a href="/visit/">Find us</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
