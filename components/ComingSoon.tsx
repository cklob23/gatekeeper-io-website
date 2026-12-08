import { comingSoon } from "@/lib/site";

export function ComingSoon() {
  return (
    <section id="soon">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">What is next</p>
          <h2>Coming soon</h2>
          <p className="lead">More fixed-price services are planned.</p>
        </div>
        <div className="soon-grid">
          {comingSoon.map((item) => (
            <div className="soon glass" key={item.title}>
              <span className="tag">Coming soon</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
