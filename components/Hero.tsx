import { mailto } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero">
      <div className="grid-floor" aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="eyebrow mono">{"// AI-delivered IT, engineer-verified"}</p>
          <h1>
            AI does the heavy lifting.
            <br />
            <span className="neon">A real engineer signs off.</span>
          </h1>
          <p className="sub">
            Fixed-price Microsoft 365 security and AI rollout services for small
            businesses. AI agents scan and draft. I verify every result before it
            reaches you.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#services">
              See services
            </a>
            <a className="btn btn-ghost" href={mailto}>
              Email support
            </a>
          </div>
          <p className="term mono">
            <span className="prompt">&gt;</span> verify --reviewer=engineer{" "}
            <span className="ok">[ok]</span>
            <span className="caret" />
          </p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <svg viewBox="0 0 440 480" className="shield-art">
            <defs>
              <clipPath id="sc">
                <path d="M220 50 L350 95 V210 C350 300 295 365 220 405 C145 365 90 300 90 210 V95 Z" />
              </clipPath>
              <linearGradient id="scan" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#00E5FF" stopOpacity="0" />
                <stop offset="1" stopColor="#00E5FF" stopOpacity=".55" />
              </linearGradient>
              <linearGradient id="ed" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#00E5FF" />
                <stop offset="1" stopColor="#FF2BD6" />
              </linearGradient>
              <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="7" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <circle
              className="ring r1"
              cx="220"
              cy="230"
              r="205"
              fill="none"
              stroke="#00E5FF"
              strokeOpacity=".5"
              strokeDasharray="3 12"
              strokeWidth="2"
            />
            <circle
              className="ring r2"
              cx="220"
              cy="230"
              r="180"
              fill="none"
              stroke="#FF2BD6"
              strokeOpacity=".55"
              strokeDasharray="40 24"
              strokeWidth="1.5"
            />
            <g className="pulse">
              <path
                d="M220 50 L350 95 V210 C350 300 295 365 220 405 C145 365 90 300 90 210 V95 Z"
                fill="rgba(0,229,255,.07)"
                stroke="url(#ed)"
                strokeWidth="3.5"
                strokeLinejoin="round"
                filter="url(#glow)"
              />
            </g>
            <g clipPath="url(#sc)" stroke="#00E5FF" strokeOpacity=".25">
              <path d="M90 150H350M90 210H350M90 270H350M90 330H350" />
              <path d="M155 50V420M220 50V420M285 50V420" />
            </g>
            <g clipPath="url(#sc)">
              <g className="scanbar">
                <rect x="90" y="-80" width="260" height="80" fill="url(#scan)" />
                <rect
                  x="90"
                  y="-3"
                  width="260"
                  height="3"
                  fill="#7FF3FF"
                  filter="url(#glow)"
                />
              </g>
            </g>
            <g
              filter="url(#glow)"
              fill="none"
              stroke="#00E5FF"
              strokeWidth="5"
              strokeLinecap="round"
            >
              <path d="M195 215 V190 a25 25 0 0 1 50 0 V215" />
              <rect
                x="180"
                y="215"
                width="80"
                height="60"
                rx="10"
                fill="rgba(0,229,255,.12)"
              />
            </g>
            <circle cx="220" cy="240" r="8" fill="#FF2BD6" filter="url(#glow)" />
            <path
              d="M220 246 V262"
              stroke="#FF2BD6"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <g fill="#00E5FF" fontFamily="JetBrains Mono, monospace" fontSize="13">
              <text x="12" y="120">
                scan.ok
              </text>
              <text x="352" y="330">
                draft.ok
              </text>
              <text x="2" y="380" fill="#FF2BD6">
                engineer.verify
              </text>
            </g>
            <g stroke="#00E5FF" strokeOpacity=".6" fill="none">
              <path d="M12 128 H60 L90 150" />
              <path d="M350 338 H395 L410 360" />
              <path d="M12 388 H70 L95 330" />
            </g>
            <g fill="#00E5FF">
              <circle cx="90" cy="150" r="4" />
              <circle cx="410" cy="360" r="4" />
              <circle cx="95" cy="330" r="4" fill="#FF2BD6" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
