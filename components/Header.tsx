import { site } from "@/data/site";

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header__inner">
        <a href="#top" className="header__brand">
          {site.name}<span>.</span>
        </a>
        <nav aria-label="Main" className="header__nav">
          <a href="#menu">Menu</a>
          <a href="#story">Our coffee</a>
          <a className="header__cta" href="#visit">Find us</a>
        </nav>
      </div>
    </header>
  );
}
