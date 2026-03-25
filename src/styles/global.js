import { COLORS } from "./theme";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html { scroll-behavior: smooth; }

  body {
    background: ${COLORS.bg};
    color: ${COLORS.text};
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: ${COLORS.surface}; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.accent}; border-radius: 4px; }

  input, textarea, button, select { font-family: inherit; }

  a { color: inherit; text-decoration: none; }

  img { display: block; max-width: 100%; }

  /* ── Animations ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-14px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(14px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.92); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes heartPop {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.6); }
    100% { transform: scale(1); }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  @keyframes shimmer {
    0%   { background-position: -400% center; }
    100% { background-position:  400% center; }
  }
  @keyframes blobPulse {
    0%, 100% { transform: scale(1) rotate(0deg); }
    33%       { transform: scale(1.05) rotate(2deg); }
    66%       { transform: scale(0.96) rotate(-2deg); }
  }

  .anim-fade-up     { animation: fadeUp 0.45s cubic-bezier(.16,1,.3,1) both; }
  .anim-fade-in     { animation: fadeIn 0.3s ease both; }
  .anim-slide-left  { animation: slideInLeft 0.35s cubic-bezier(.16,1,.3,1) both; }
  .anim-slide-right { animation: slideInRight 0.35s cubic-bezier(.16,1,.3,1) both; }
  .anim-scale-in    { animation: scaleIn 0.3s cubic-bezier(.16,1,.3,1) both; }
  .anim-heart-pop   { animation: heartPop 0.4s cubic-bezier(.16,1,.3,1); }
  .anim-spin        { animation: spin 0.8s linear infinite; }

  /* ── Utility classes ── */
  .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .glass {
    background: rgba(26,26,38,0.7);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
  }
`;

let injected = false;
export function injectGlobalStyles() {
  if (injected) return;
  injected = true;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.prepend(style);
}
