import { mailto, site } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="contact-box glass">
          <p className="eyebrow">Contact</p>
          <h2>Not sure which tier fits?</h2>
          <p className="lead">
            Send me a short note about your setup and I will point you to the
            right one.
          </p>
          <a className="mail" href={mailto}>
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
