import type { CSSProperties } from "react";

const PARTICLES = [
  { left: "6%", top: "78%", size: 3, color: "#00c8ff", dur: "9s", delay: "0s" },
  { left: "14%", top: "62%", size: 2, color: "#a855f7", dur: "11s", delay: "1.2s" },
  { left: "22%", top: "84%", size: 4, color: "#00c8ff", dur: "8.5s", delay: "0.6s" },
  { left: "31%", top: "72%", size: 2, color: "#f8fafc", dur: "10s", delay: "2.1s" },
  { left: "42%", top: "88%", size: 3, color: "#a855f7", dur: "9.5s", delay: "0.8s" },
  { left: "51%", top: "66%", size: 2, color: "#00c8ff", dur: "12s", delay: "3s" },
  { left: "60%", top: "81%", size: 3, color: "#7c3aed", dur: "8s", delay: "1.7s" },
  { left: "69%", top: "70%", size: 4, color: "#00c8ff", dur: "10.5s", delay: "0.3s" },
  { left: "78%", top: "86%", size: 2, color: "#f8fafc", dur: "9s", delay: "2.5s" },
  { left: "86%", top: "64%", size: 3, color: "#a855f7", dur: "11.5s", delay: "1s" },
  { left: "93%", top: "79%", size: 2, color: "#00c8ff", dur: "8.8s", delay: "1.9s" },
  { left: "36%", top: "54%", size: 2, color: "#00c8ff", dur: "13s", delay: "2.8s" },
  { left: "74%", top: "52%", size: 3, color: "#a855f7", dur: "12.5s", delay: "0.4s" },
  { left: "18%", top: "48%", size: 2, color: "#f8fafc", dur: "10s", delay: "3.4s" },
];

export default function EnergyParticles({ count = 14 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      {PARTICLES.slice(0, count).map((p, idx) => (
        <span
          key={idx}
          className="energy-particle absolute rounded-full"
          style={
            {
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
              "--dur": p.dur,
              "--delay": p.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
