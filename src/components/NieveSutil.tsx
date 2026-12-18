import type { CSSProperties } from "react";

interface CopoNieve {
  id: number;
  left: string;
  staticTop: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  esSimbolo?: boolean;
  soloEscritorio?: boolean;
}

const COPOS_NIEVE: CopoNieve[] = [
  { id: 1, left: "4%", staticTop: "12%", size: 15, duration: "13s", delay: "-2s", drift: "20px", opacity: 0.45, esSimbolo: true },
  { id: 2, left: "10%", staticTop: "42%", size: 7, duration: "16s", delay: "-9s", drift: "-14px", opacity: 0.42, soloEscritorio: true },
  { id: 3, left: "16%", staticTop: "70%", size: 13, duration: "14s", delay: "-5s", drift: "22px", opacity: 0.4, esSimbolo: true },
  { id: 4, left: "23%", staticTop: "24%", size: 8, duration: "18s", delay: "-12s", drift: "-18px", opacity: 0.38, soloEscritorio: true },
  { id: 5, left: "30%", staticTop: "56%", size: 16, duration: "15s", delay: "-4s", drift: "16px", opacity: 0.46, esSimbolo: true },
  { id: 6, left: "38%", staticTop: "18%", size: 6, duration: "17s", delay: "-11s", drift: "-12px", opacity: 0.36, soloEscritorio: true },
  { id: 7, left: "46%", staticTop: "82%", size: 14, duration: "12.5s", delay: "-6s", drift: "20px", opacity: 0.42, esSimbolo: true },
  { id: 8, left: "53%", staticTop: "32%", size: 7, duration: "16.5s", delay: "-3s", drift: "-20px", opacity: 0.4, soloEscritorio: true },
  { id: 9, left: "60%", staticTop: "64%", size: 15, duration: "14.5s", delay: "-8s", drift: "14px", opacity: 0.45, esSimbolo: true },
  { id: 10, left: "67%", staticTop: "14%", size: 6, duration: "19s", delay: "-14s", drift: "-16px", opacity: 0.38, soloEscritorio: true },
  { id: 11, left: "74%", staticTop: "48%", size: 14, duration: "13.5s", delay: "-1s", drift: "18px", opacity: 0.44, esSimbolo: true },
  { id: 12, left: "81%", staticTop: "76%", size: 8, duration: "17.5s", delay: "-10s", drift: "-15px", opacity: 0.4, soloEscritorio: true },
  { id: 13, left: "88%", staticTop: "22%", size: 16, duration: "15.5s", delay: "-7s", drift: "12px", opacity: 0.46, esSimbolo: true },
  { id: 14, left: "94%", staticTop: "58%", size: 7, duration: "18.5s", delay: "-13s", drift: "-14px", opacity: 0.38, soloEscritorio: true },
  { id: 15, left: "97%", staticTop: "86%", size: 12, duration: "15s", delay: "-4.5s", drift: "-16px", opacity: 0.4, esSimbolo: true },
];

type EstiloCopo = CSSProperties & {
  "--drift-x": string;
  "--copo-opacity": number;
  "--static-top": string;
};

export function NieveSutil() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {COPOS_NIEVE.map((copo) => {
        const estilo: EstiloCopo = {
          left: copo.left,
          animationDuration: copo.duration,
          animationDelay: copo.delay,
          "--drift-x": copo.drift,
          "--copo-opacity": copo.opacity,
          "--static-top": copo.staticTop,
          ...(copo.esSimbolo
            ? { fontSize: `${copo.size}px`, lineHeight: 1 }
            : { width: `${copo.size}px`, height: `${copo.size}px` }),
        };

        return (
          <span
            key={copo.id}
            style={estilo}
            className={`copo-nieve ${
              copo.esSimbolo ? "copo-nieve-simbolo" : "copo-nieve-punto"
            } ${copo.soloEscritorio ? "hidden sm:block" : "block"}`}
          >
            {copo.esSimbolo ? "❄" : null}
          </span>
        );
      })}
    </div>
  );
}
