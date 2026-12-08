import { steps } from "@/lib/site";

export function HowItWorks() {
  return (
    <section id="how">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">How it works</p>
          <h2>Fast AI work, checked by a real person</h2>
          <p className="lead">
            Every request follows the same four steps, and nothing reaches you
            until I have verified it.
          </p>
        </div>
        <ol className="steps">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className={`step glass${step.human ? " human" : ""}`}
            >
              <span className="num">{i + 1}</span>
              <span className="who">{step.who}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
