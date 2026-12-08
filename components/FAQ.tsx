import { faq } from "@/lib/site";

function Answer({
  a,
  emphasize,
}: {
  a: string;
  emphasize?: string;
}) {
  if (!emphasize || !a.includes(emphasize)) {
    return <div className="ans">{a}</div>;
  }
  const [before, after] = a.split(emphasize);
  return (
    <div className="ans">
      {before}
      <b>{emphasize}</b>
      {after}
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">FAQ</p>
          <h2>Questions, answered</h2>
        </div>
        <div className="faq">
          {faq.map((item, i) => (
            <details className="glass" key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <Answer a={item.a} emphasize={item.emphasize} />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
