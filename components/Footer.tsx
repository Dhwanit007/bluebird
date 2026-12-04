import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <a href="#top" className="footer__brand">{site.name}.</a>
        <p>© {new Date().getFullYear()} {site.name} · Made fresh on Mill Street.</p>
        <a className="footer__social" href={`https://instagram.com/${site.instagram.replace("@", "")}`} target="_blank" rel="noreferrer">
          Instagram {site.instagram} ↗
        </a>
      </div>
    </footer>
  );
}
