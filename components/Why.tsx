import { whyPoints } from "@/lib/site";

export function Why() {
  return (
    <section id="why">
      <div className="wrap why-grid">
        <div>
          <p className="eyebrow">Why work with me</p>
          <h2>You get an engineer, not just a tool</h2>
          <p className="lead">
            AI makes the work faster. It does not make it trustworthy on its
            own, so I put my own judgment between the AI and you.
          </p>
          <p className="why-quote">I read every report before you do.</p>
        </div>
        <div className="why-cards">
          {whyPoints.map((point) => (
            <div className="why glass" key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
