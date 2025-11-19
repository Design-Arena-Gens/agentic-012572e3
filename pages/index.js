export default function HomePage() {
  return (
    <main>
      <style jsx global>{`
        :root {
          --bg-start: #0a0f1f;
          --bg-end: #1a2751;
          --accent: #f5e6c8;
          --gold: #f7d774;
          --white: #ffffff;
          --sky: radial-gradient(1200px 800px at 50% -10%, #94b0ff33, transparent 60%),
                 radial-gradient(800px 600px at 80% 10%, #ffd39922, transparent 60%);
        }
        html, body, #__next { height: 100%; }
        body {
          margin: 0;
          font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji";
          color: var(--accent);
          background: linear-gradient(180deg, var(--bg-start), var(--bg-end));
        }
        main {
          min-height: 100vh;
          display: grid;
          place-items: center;
          overflow: hidden;
          position: relative;
          background-image: var(--sky);
        }
        .wrap {
          width: min(1200px, 96vw);
          aspect-ratio: 16/9;
          position: relative;
          display: grid;
          grid-template-rows: 1fr auto;
          gap: 20px;
        }
        h1 {
          position: absolute;
          top: 16px;
          left: 16px;
          margin: 0;
          font-weight: 600;
          font-size: clamp(18px, 2.2vw, 22px);
          letter-spacing: 0.06em;
          color: #e9e4ff;
          text-shadow: 0 1px 0 #0008, 0 8px 40px #6e8cff44;
        }
        .credit {
          align-self: end;
          justify-self: center;
          color: #d9d0b7;
          font-size: 12px;
          opacity: 0.9;
        }
        svg { width: 100%; height: 100%; border-radius: 16px; }
        .twinkle { animation: twinkle 6s ease-in-out infinite; }
        .float-slow { animation: float 7.5s ease-in-out infinite; }
        .float-fast { animation: float 5s ease-in-out infinite; }
        .glow { filter: drop-shadow(0 0 18px #fff6) drop-shadow(0 0 42px #f7d77455); }
        @keyframes twinkle { 0%,100%{opacity: .6} 50%{opacity: 1} }
        @keyframes float { 0%{ transform: translateY(0px)} 50%{transform: translateY(-10px)} 100%{ transform: translateY(0px)} }
      `}</style>

      <div className="wrap">
        <h1>Un ?ngel bajando del monte Sina?</h1>
        <svg viewBox="0 0 1600 900" role="img" aria-label="?ngel descendiendo sobre el Monte Sina? al anochecer">
          <defs>
            <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0a0f1f" />
              <stop offset="100%" stopColor="#1a2751" />
            </linearGradient>
            <linearGradient id="golden" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff8e6" />
              <stop offset="100%" stopColor="#f7d774" />
            </linearGradient>
            <radialGradient id="halo" cx="50%" cy="45%" r="40%">
              <stop offset="0%" stopColor="#fff6" />
              <stop offset="60%" stopColor="#fff2" />
              <stop offset="100%" stopColor="#fff0" />
            </radialGradient>
            <linearGradient id="wing" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#e8ecff" stopOpacity="0.6" />
            </linearGradient>
            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <clipPath id="mountClip">
              <rect x="0" y="0" width="1600" height="900" rx="16" ry="16" />
            </clipPath>
          </defs>

          {/* Background gradient */}
          <rect width="1600" height="900" fill="url(#dusk)" />

          {/* Stars */}
          <g className="twinkle" opacity="0.85">
            {Array.from({ length: 120 }).map((_, i) => {
              const x = (i * 127) % 1600;
              const y = (i * 337) % 700;
              const r = ((i * 91) % 3) + 0.6;
              const o = 0.35 + ((i * 13) % 60) / 200;
              return <circle key={i} cx={x} cy={y} r={r} fill="#eaefff" opacity={o} />;
            })}
          </g>

          {/* Subtle halo glow across sky */}
          <ellipse cx="800" cy="350" rx="520" ry="260" fill="url(#halo)" />

          {/* Sinai mountain silhouettes */}
          <g clipPath="url(#mountClip)">
            <g transform="translate(0, 140)">
              <path d="M0,650 C180,520 320,520 520,620 C700,710 880,620 1080,520 C1270,426 1460,470 1600,560 L1600,800 L0,800 Z" fill="#0e1530" opacity="0.55"/>
              <path d="M0,700 C220,560 400,560 600,650 C820,750 980,640 1220,540 C1410,460 1500,500 1600,560 L1600,900 L0,900 Z" fill="#0b1228" opacity="0.8"/>
            </g>
          </g>

          {/* Angel group */}
          <g className="float-slow" transform="translate(1040, 260)">
            {/* Right wing */}
            <g transform="translate(40,60) rotate(10)" filter="url(#softGlow)">
              <path d="M0,0 C60,-30 120,-20 160,20 C200,60 210,110 180,150 C150,190 90,210 30,180 C-10,160 -20,120 -6,80 C8,40 30,14 0,0 Z" fill="url(#wing)" />
              <path d="M40,40 C90,10 140,20 170,60" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3" fill="none" />
              <path d="M30,70 C80,40 130,50 160,90" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2.6" fill="none" />
              <path d="M20,100 C70,70 115,80 145,115" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.2" fill="none" />
            </g>

            {/* Left wing */}
            <g transform="translate(-40,60) rotate(-10)" filter="url(#softGlow)">
              <path d="M0,0 C-60,-30 -120,-20 -160,20 C-200,60 -210,110 -180,150 C-150,190 -90,210 -30,180 C10,160 20,120 6,80 C-8,40 -30,14 0,0 Z" fill="url(#wing)" />
              <path d="M-40,40 C-90,10 -140,20 -170,60" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3" fill="none" />
              <path d="M-30,70 C-80,40 -130,50 -160,90" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2.6" fill="none" />
              <path d="M-20,100 C-70,70 -115,80 -145,115" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.2" fill="none" />
            </g>

            {/* Body */}
            <g className="glow">
              <ellipse cx="0" cy="120" rx="28" ry="38" fill="url(#golden)" />
              <path d="M-26,160 C-38,210 -30,260 -6,310 C-2,318 2,318 6,310 C30,260 38,210 26,160 Z" fill="url(#golden)" />
              <circle cx="0" cy="110" r="12" fill="#fff" />
              <ellipse cx="0" cy="90" rx="32" ry="6" fill="#f7d774" opacity="0.3" />
            </g>

            {/* Light rays */}
            <g className="float-fast" opacity="0.35">
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = -70 + i * 12;
                return (
                  <rect key={i} x="-2" y="160" width="4" height="240" fill="#fff8e6" transform={`rotate(${angle}) translate(0,-60)`} rx="2" />
                );
              })}
            </g>
          </g>

          {/* Dust motes below */}
          <g className="twinkle">
            {Array.from({ length: 40 }).map((_, i) => {
              const x = 500 + (i * 61) % 600;
              const y = 620 + (i * 47) % 180;
              const r = 0.8 + ((i * 7) % 10) / 10;
              return <circle key={i} cx={x} cy={y} r={r} fill="#ffd" opacity="0.35" />;
            })}
          </g>

          {/* Foreground ridge */}
          <path d="M0,860 C140,800 320,780 520,820 C760,868 980,840 1240,800 C1420,772 1520,792 1600,820 L1600,900 L0,900 Z" fill="#0a0f1f"/>
        </svg>

        <div className="credit">Ilustraci?n SVG animada ? Sinai</div>
      </div>
    </main>
  );
}
