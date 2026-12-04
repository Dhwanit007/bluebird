import { hours, site } from "@/data/site";

export default function Visit() {
  return (
    <section id="visit" className="section visit" aria-labelledby="visit-title">
      <div className="wrap visit__grid">
        <div>
          <p className="eyebrow">We saved you a seat</p>
          <h2 id="visit-title" className="section__title visit__title">Come in.<br />Stay awhile.</h2>
          <address className="visit__address">
            {site.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <p className="visit__contact">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <a
            className="visit__map-link"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
            target="_blank"
            rel="noreferrer"
          >
            Get directions ↗
          </a>
        </div>

        <div>
          <h3 className="visit__hours-title">Opening hours</h3>
          <table className="hours">
            <tbody>
              {hours.map((h) => (
                <tr key={h.days}>
                  <th scope="row">{h.days}</th>
                  <td>{h.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="wrap visit__map-wrap">
        <iframe
          className="visit__map"
          title="Map showing Bluebird's reference location near Café Coffee Day in Vadaj, Ahmedabad"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
