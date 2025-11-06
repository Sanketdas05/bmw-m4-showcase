import React, { useEffect, useState } from "react";

// 1. List all files to preload (update these paths for your assets)
const preloadFiles = [
  "/bmw.glb",
  "/rotate.glb",
  "/BMW.mp4",
  "/cylinder.mp4",
  "/dashboard.mp4",
  "/engine.mp4",
  "/gear.mp4",
  "/hero.mp4",
  "/steering.mp4",
  "/tire.mp4",
  "/download.jpeg",
  "/font/BBHSansBartlettGrotesk.ttf",
  "/font/BebasNeue-Regular.ttf",
  "/font/Lexend-Variable.ttf",
];
function loadFile(url) {
  return fetch(url, { method: "GET" }).then(() => true);
}

// Wavy fill BMW text SVG
function BMWTextLoader({ filled = false }) {
  const HEIGHT = 140,
    WIDTH = 740;
  const duration = 1200; // ms for fill animation
  const [progress, setProgress] = useState(0);
  const [waveOffset, setWaveOffset] = useState(0);

  // Animate fill and waving even after preload finished
  useEffect(() => {
    // Simulate wave motion
    const waveAnim = setInterval(
      () => setWaveOffset((o) => (o + 3) % WIDTH),
      25
    );
    if (!filled && progress < 100) {
      // Animate the fill from 0 to 100% on mount (not showing a progress bar: just smooth fill)
      let start = null;
      function animateFill(ts) {
        if (!start) start = ts;
        const elapsed = ts - start;
        const percent = Math.min(100, Math.round((elapsed / duration) * 100));
        setProgress(percent);
        if (percent < 100) requestAnimationFrame(animateFill);
      }
      requestAnimationFrame(animateFill);
    }
    if (filled) setProgress(100);
    return () => clearInterval(waveAnim);
  }, [filled, WIDTH, duration]);

  const fillY = HEIGHT - HEIGHT * (progress / 100);
  // Sine wave for animated top
  const amplitude = 10,
    freq = 1.5,
    points = 36;
  let d = `M 0 ${fillY}`;
  for (let i = 0; i <= points; ++i) {
    const x = (i / points) * WIDTH;
    const y =
      fillY + amplitude * Math.sin(((x + waveOffset) * freq * Math.PI) / WIDTH);
    d += ` L${x} ${y}`;
  }
  d += ` L${WIDTH} ${HEIGHT} L0 ${HEIGHT} Z`;

  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      {/* Hollow header outline */}
      <text
        x="50%"
        y={HEIGHT - 20}
        textAnchor="middle"
        fontFamily="'Heading"
        fontWeight="900"
        fontSize="150"
        letterSpacing="8px"
        fill="none"
        stroke="#d1d5db"
        strokeWidth="1"
      >
        BMW
      </text>
      {/* Mask for the text */}
      <clipPath id="bmwtextclip">
        <text
          x="50%"
          y={HEIGHT - 20}
          textAnchor="middle"
          fontFamily="'heading"
          fontWeight="900"
          fontSize="150"
          letterSpacing="8px"
        >
          BMW
        </text>
      </clipPath>
      {/* Wavy fill shape clipped to text */}
      <path
        d={d}
        clipPath="url(#bmwtextclip)"
        fill="url(#bmwgradient)"
        style={{ transition: "d 0.3s" }}
      />
      <defs>
        <linearGradient id="bmwgradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7e7e7" /> 
          <stop offset="42%" stopColor="#5d6a75" /> 
          <stop offset="65%" stopColor="#E2D4B7" /> 
          <stop offset="100%" stopColor="#15181b" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Loader with fade transition to app
export function UniversalPreloader({ children }) {
  const [ready, setReady] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    Promise.all(preloadFiles.map((url) => loadFile(url))).then(() => {
      // Wait for fill to complete before fade out
      setTimeout(() => setFadeOut(true), 500);
      setTimeout(() => setReady(true), 1600); // match animation fade duration
    });
  }, []);

  // Fade loader out and app in
  return (
    <div>
      <div
        style={{
          pointerEvents: ready ? "none" : "auto",
          opacity: fadeOut ? 0 : 1,
          transition: "opacity 1.2s cubic-bezier(.6,.3,.5,1)",
          position: "fixed",
          zIndex: 99,
          left: 0,
          top: 0,
          width: "100vw",
          height: "100vh",
          background: "#15181b", // Always use your site's dark bg!
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BMWTextLoader filled={fadeOut} />
      </div>
      <div
        style={{
          opacity: ready ? 1 : 0,
          transition: "opacity 1.2s cubic-bezier(.5,.5,.6,1.2)",
          position: "relative",
          zIndex: 1,
          minHeight: "100vh",
          background: "#15181b", // Ensure this matches
        }}
      >
        {children}
      </div>
    </div>
  );
}
