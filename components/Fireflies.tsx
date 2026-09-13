'use client';

import React, { useMemo } from 'react';

// Deterministic pseudo-random generator (Mulberry32) to avoid SSR hydration mismatch
function seededRandom(seed: number) {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export default function Fireflies({ count = 18 }: { count?: number }) {
  const { css, fireflies } = useMemo(() => {
    let styleString = `
      .firefly-container {
        position: fixed;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
        z-index: 12;
      }
      .firefly {
        position: fixed;
        left: 50%;
        top: 50%;
        width: 5px;
        height: 5px;
        margin: -2px 0 0 9.8vw;
        animation: ease 200s alternate infinite;
        pointer-events: none;
      }
      .firefly::before,
      .firefly::after {
        content: '';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        transform-origin: -10vw;
      }
      .firefly::before {
        background: rgba(0, 0, 0, 0.35);
        opacity: 0.3;
        animation: firefly-drift ease alternate infinite;
      }
      .firefly::after {
        background: #fff;
        opacity: 0;
        box-shadow: 0 0 10px 2px var(--theme-accent, #f472b6);
        animation: firefly-drift ease alternate infinite, firefly-flash ease infinite;
      }

      @keyframes firefly-drift {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }

      @keyframes firefly-flash {
        0%, 30%, 100% {
          opacity: 0;
          box-shadow: 0 0 0px 0px var(--theme-accent, #f472b6);
        }
        5% {
          opacity: 1;
          box-shadow: 0 0 16px 4px var(--theme-accent, #f472b6), 0 0 30px 8px var(--theme-accent, #f472b6);
        }
      }
    `;

    const items: Array<{
      id: number;
      moveName: string;
      rotationSpeed: string;
      flashDuration: string;
      flashDelay: string;
    }> = [];

    for (let i = 1; i <= count; i++) {
      const seedBase = i * 7919;
      const steps = Math.floor(seededRandom(seedBase + 1) * 12) + 16;
      const rotationSpeed = (seededRandom(seedBase + 2) * 10 + 8).toFixed(1) + 's';
      const flashDuration = (Math.floor(seededRandom(seedBase + 3) * 6000) + 5000) + 'ms';
      const flashDelay = (Math.floor(seededRandom(seedBase + 4) * 8000) + 400) + 'ms';
      const moveName = `firefly-move-${i}`;

      let keyframes = `@keyframes ${moveName} {\n`;
      for (let s = 0; s <= steps; s++) {
        const percent = (s * (100 / steps)).toFixed(1);
        const tx = (seededRandom(seedBase + 100 + s * 3) * 100 - 50).toFixed(1);
        const ty = (seededRandom(seedBase + 200 + s * 3) * 100 - 50).toFixed(1);
        const scale = (seededRandom(seedBase + 300 + s * 3) * 0.75 + 0.25).toFixed(2);
        keyframes += `  ${percent}% { transform: translateX(${tx}vw) translateY(${ty}vh) scale(${scale}); }\n`;
      }
      keyframes += `}\n`;

      styleString += keyframes;
      styleString += `
        .firefly-${i} {
          animation-name: ${moveName};
        }
        .firefly-${i}::before {
          animation-duration: ${rotationSpeed};
        }
        .firefly-${i}::after {
          animation-duration: ${rotationSpeed}, ${flashDuration};
          animation-delay: 0ms, ${flashDelay};
        }
      `;

      items.push({
        id: i,
        moveName,
        rotationSpeed,
        flashDuration,
        flashDelay,
      });
    }

    return { css: styleString, fireflies: items };
  }, [count]);

  return (
    <aside aria-hidden="true" className="firefly-container">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {fireflies.map((f) => (
        <span key={f.id} className={`firefly firefly-${f.id}`} />
      ))}
    </aside>
  );
}
