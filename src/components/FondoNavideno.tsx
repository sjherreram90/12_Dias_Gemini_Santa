import type { CSSProperties } from "react";

interface ElementoFondo {
  id: string;
  tipo: "arbol" | "reno";
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  /** Altura en cm (siempre <= 3cm) */
  alturaCm: number;
  voltear?: boolean;
  retraso?: string;
  soloEscritorio?: boolean;
}

const ELEMENTOS_FONDO: ElementoFondo[] = [
  // Esquinas y laterales superiores
  { id: "arbol-1", tipo: "arbol", top: "4%", left: "2%", alturaCm: 2.6, retraso: "0s" },
  { id: "reno-1", tipo: "reno", top: "7%", left: "9%", alturaCm: 2.2, retraso: "0.4s", soloEscritorio: true },
  { id: "reno-2", tipo: "reno", top: "5%", right: "3%", alturaCm: 2.4, voltear: true, retraso: "0.8s" },
  { id: "arbol-2", tipo: "arbol", top: "10%", right: "10%", alturaCm: 2.3, retraso: "1.1s", soloEscritorio: true },

  // Laterales medios
  { id: "reno-3", tipo: "reno", top: "34%", left: "1.5%", alturaCm: 2.3, retraso: "0.5s", soloEscritorio: true },
  { id: "arbol-3", tipo: "arbol", top: "48%", left: "2.5%", alturaCm: 2.7, retraso: "1.4s", soloEscritorio: true },
  { id: "arbol-4", tipo: "arbol", top: "36%", right: "2%", alturaCm: 2.5, retraso: "0.3s", soloEscritorio: true },
  { id: "reno-4", tipo: "reno", top: "54%", right: "1.8%", alturaCm: 2.2, voltear: true, retraso: "1.2s", soloEscritorio: true },

  // Zona inferior (visible en móvil y escritorio)
  { id: "arbol-5", tipo: "arbol", bottom: "10%", left: "3%", alturaCm: 2.8, retraso: "0.6s" },
  { id: "reno-5", tipo: "reno", bottom: "4%", left: "12%", alturaCm: 2.3, retraso: "0.2s" },
  { id: "arbol-6", tipo: "arbol", bottom: "3%", left: "28%", alturaCm: 2.1, retraso: "1.5s", soloEscritorio: true },
  { id: "reno-6", tipo: "reno", bottom: "3.5%", left: "46%", alturaCm: 2.2, voltear: true, retraso: "0.9s", soloEscritorio: true },
  { id: "arbol-7", tipo: "arbol", bottom: "3%", right: "27%", alturaCm: 2.4, retraso: "0.7s", soloEscritorio: true },
  { id: "reno-7", tipo: "reno", bottom: "4.5%", right: "12%", alturaCm: 2.3, voltear: true, retraso: "1.3s" },
  { id: "arbol-8", tipo: "arbol", bottom: "11%", right: "2.5%", alturaCm: 2.7, retraso: "0.1s" },

  // Detalles suaves intermedios
  { id: "reno-8", tipo: "reno", top: "70%", left: "4%", alturaCm: 2.1, retraso: "1.6s", soloEscritorio: true },
  { id: "arbol-9", tipo: "arbol", top: "72%", right: "4%", alturaCm: 2.4, retraso: "0.9s", soloEscritorio: true },

  // Renos y árboles más pequeños entre los existentes para evitar espacios vacíos
  // Franja superior
  { id: "arbol-mini-1", tipo: "arbol", top: "2.5%", left: "17%", alturaCm: 1.4, retraso: "0.3s" },
  { id: "reno-mini-1", tipo: "reno", top: "5.5%", left: "26%", alturaCm: 1.25, retraso: "0.9s", soloEscritorio: true },
  { id: "arbol-mini-2", tipo: "arbol", top: "2%", left: "36%", alturaCm: 1.3, retraso: "0.6s" },
  { id: "reno-mini-2", tipo: "reno", top: "4%", left: "48%", alturaCm: 1.2, voltear: true, retraso: "1.1s" },
  { id: "arbol-mini-3", tipo: "arbol", top: "2.5%", right: "35%", alturaCm: 1.35, retraso: "0.2s", soloEscritorio: true },
  { id: "reno-mini-3", tipo: "reno", top: "6%", right: "24%", alturaCm: 1.25, voltear: true, retraso: "1.4s" },
  { id: "arbol-mini-4", tipo: "arbol", top: "3%", right: "16%", alturaCm: 1.45, retraso: "0.7s", soloEscritorio: true },

  // Franja superior-media (bordes e intermedios)
  { id: "arbol-mini-5", tipo: "arbol", top: "17%", left: "2.5%", alturaCm: 1.55, retraso: "0.5s" },
  { id: "reno-mini-4", tipo: "reno", top: "22%", left: "8%", alturaCm: 1.3, retraso: "1.2s", soloEscritorio: true },
  { id: "arbol-mini-6", tipo: "arbol", top: "15%", left: "16%", alturaCm: 1.2, retraso: "0.8s", soloEscritorio: true },
  { id: "reno-mini-5", tipo: "reno", top: "26%", left: "4%", alturaCm: 1.25, voltear: true, retraso: "0.4s" },
  { id: "arbol-mini-7", tipo: "arbol", top: "16%", left: "31%", alturaCm: 1.15, retraso: "1.0s", soloEscritorio: true },
  { id: "reno-mini-6", tipo: "reno", top: "18%", left: "49%", alturaCm: 1.1, retraso: "0.3s", soloEscritorio: true },
  { id: "arbol-mini-8", tipo: "arbol", top: "16%", right: "30%", alturaCm: 1.2, retraso: "1.3s", soloEscritorio: true },
  { id: "reno-mini-7", tipo: "reno", top: "19%", right: "14%", alturaCm: 1.25, voltear: true, retraso: "0.6s", soloEscritorio: true },
  { id: "arbol-mini-9", tipo: "arbol", top: "21%", right: "3%", alturaCm: 1.5, retraso: "0.9s" },
  { id: "reno-mini-8", tipo: "reno", top: "27%", right: "8%", alturaCm: 1.2, retraso: "1.5s", soloEscritorio: true },

  // Laterales y franja central
  { id: "arbol-mini-10", tipo: "arbol", top: "41%", left: "5.5%", alturaCm: 1.35, retraso: "0.2s" },
  { id: "reno-mini-9", tipo: "reno", top: "58%", left: "2%", alturaCm: 1.3, retraso: "0.8s" },
  { id: "arbol-mini-11", tipo: "arbol", top: "62%", left: "7.5%", alturaCm: 1.25, retraso: "1.1s", soloEscritorio: true },
  { id: "arbol-mini-12", tipo: "arbol", top: "33%", left: "48.5%", alturaCm: 1.2, retraso: "0.5s", soloEscritorio: true },
  { id: "reno-mini-10", tipo: "reno", top: "47%", left: "47.5%", alturaCm: 1.15, retraso: "1.0s", soloEscritorio: true },
  { id: "arbol-mini-13", tipo: "arbol", top: "61%", left: "48.8%", alturaCm: 1.25, retraso: "0.4s", soloEscritorio: true },
  { id: "reno-mini-11", tipo: "reno", top: "50%", left: "25%", alturaCm: 1.1, retraso: "0.7s" },
  { id: "arbol-mini-14", tipo: "arbol", top: "52%", right: "22%", alturaCm: 1.15, retraso: "1.3s" },
  { id: "reno-mini-12", tipo: "reno", top: "44%", right: "5%", alturaCm: 1.35, voltear: true, retraso: "0.7s" },
  { id: "arbol-mini-15", tipo: "arbol", top: "63%", right: "2.5%", alturaCm: 1.4, retraso: "0.3s" },
  { id: "reno-mini-13", tipo: "reno", top: "65%", right: "8%", alturaCm: 1.2, voltear: true, retraso: "1.4s", soloEscritorio: true },

  // Transición media-baja y colinas inferiores
  { id: "arbol-mini-16", tipo: "arbol", top: "77%", left: "8%", alturaCm: 1.3, retraso: "0.6s" },
  { id: "reno-mini-14", tipo: "reno", top: "79%", left: "21%", alturaCm: 1.2, retraso: "1.2s", soloEscritorio: true },
  { id: "arbol-mini-17", tipo: "arbol", top: "75%", left: "48%", alturaCm: 1.3, retraso: "0.9s", soloEscritorio: true },
  { id: "reno-mini-15", tipo: "reno", top: "80%", right: "21%", alturaCm: 1.25, voltear: true, retraso: "0.4s", soloEscritorio: true },
  { id: "arbol-mini-18", tipo: "arbol", top: "78%", right: "9%", alturaCm: 1.35, retraso: "1.0s" },

  { id: "arbol-mini-19", tipo: "arbol", bottom: "1.5%", left: "8%", alturaCm: 1.35, retraso: "0.5s" },
  { id: "arbol-mini-20", tipo: "arbol", bottom: "7.5%", left: "20%", alturaCm: 1.4, retraso: "0.8s" },
  { id: "reno-mini-16", tipo: "reno", bottom: "2%", left: "21%", alturaCm: 1.2, voltear: true, retraso: "1.3s", soloEscritorio: true },
  { id: "reno-mini-17", tipo: "reno", bottom: "6%", left: "37%", alturaCm: 1.3, retraso: "0.2s" },
  { id: "arbol-mini-21", tipo: "arbol", bottom: "1.5%", left: "39%", alturaCm: 1.2, retraso: "1.1s", soloEscritorio: true },
  { id: "arbol-mini-22", tipo: "arbol", bottom: "7%", left: "55%", alturaCm: 1.35, retraso: "0.4s" },
  { id: "reno-mini-18", tipo: "reno", bottom: "2%", right: "37%", alturaCm: 1.25, retraso: "1.4s", soloEscritorio: true },
  { id: "reno-mini-19", tipo: "reno", bottom: "7.5%", right: "20%", alturaCm: 1.3, voltear: true, retraso: "0.7s" },
  { id: "arbol-mini-23", tipo: "arbol", bottom: "2%", right: "20%", alturaCm: 1.25, retraso: "0.1s", soloEscritorio: true },
  { id: "arbol-mini-24", tipo: "arbol", bottom: "2%", right: "7.5%", alturaCm: 1.4, retraso: "0.9s" },
];

function ArbolNavidadSvg({ idSuffix, retraso }: { idSuffix: string; retraso: string }) {
  const starGlowId = `estrella-lila-${idSuffix}`;
  const lightGlowId = `luz-arbol-${idSuffix}`;

  const styleDelay = (offsetSeg: number): CSSProperties => ({
    animationDelay: `calc(${retraso} + ${offsetSeg}s)`,
  });

  return (
    <svg
      viewBox="0 0 100 120"
      className="h-full w-auto overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={starGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#faf5ff" stopOpacity="1" />
          <stop offset="35%" stopColor="#e9d5ff" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#c084fc" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#9333ea" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={lightGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="45%" stopColor="#d8b4fe" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#9333ea" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sombra suave en la nieve */}
      <ellipse cx="50" cy="113" rx="22" ry="4" fill="#c4b5fd" fillOpacity="0.35" />

      {/* Tronco */}
      <rect x="44" y="96" width="12" height="16" rx="2.5" fill="#78350f" />
      <rect x="46" y="96" width="4" height="16" rx="1" fill="#92400e" fillOpacity="0.5" />

      {/* Capas del pino */}
      <path
        d="M50 48 L84 98 Q50 103 16 98 Z"
        fill="#14532d"
        stroke="#0f3d21"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M50 32 L78 74 Q50 79 22 74 Z"
        fill="#166534"
        stroke="#14532d"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M50 18 L70 50 Q50 55 30 50 Z"
        fill="#15803d"
        stroke="#166534"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Guirnalda sutil */}
      <path
        d="M36 46 Q50 52 64 46"
        stroke="#e9d5ff"
        strokeWidth="1.4"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      <path
        d="M28 69 Q50 77 72 69"
        stroke="#e9d5ff"
        strokeWidth="1.5"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      <path
        d="M22 92 Q50 101 78 92"
        stroke="#e9d5ff"
        strokeWidth="1.6"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />

      {/* Lucecitas luminosas sobre el árbol */}
      <g className="luz-arbol-parpadeo" style={styleDelay(0.1)}>
        <circle cx="43" cy="39" r="6" fill={`url(#${lightGlowId})`} />
        <circle cx="43" cy="39" r="2.3" fill="#f3e8ff" />
      </g>
      <g className="luz-arbol-parpadeo" style={styleDelay(0.7)}>
        <circle cx="57" cy="43" r="6" fill={`url(#${lightGlowId})`} />
        <circle cx="57" cy="43" r="2.3" fill="#fde68a" />
      </g>
      <g className="luz-arbol-parpadeo" style={styleDelay(0.35)}>
        <circle cx="36" cy="63" r="6.5" fill={`url(#${lightGlowId})`} />
        <circle cx="36" cy="63" r="2.5" fill="#e9d5ff" />
      </g>
      <g className="luz-arbol-parpadeo" style={styleDelay(1.05)}>
        <circle cx="51" cy="60" r="6.5" fill={`url(#${lightGlowId})`} />
        <circle cx="51" cy="60" r="2.5" fill="#c084fc" />
      </g>
      <g className="luz-arbol-parpadeo" style={styleDelay(0.55)}>
        <circle cx="64" cy="66" r="6.5" fill={`url(#${lightGlowId})`} />
        <circle cx="64" cy="66" r="2.4" fill="#fef3c7" />
      </g>
      <g className="luz-arbol-parpadeo" style={styleDelay(0.9)}>
        <circle cx="30" cy="86" r="7" fill={`url(#${lightGlowId})`} />
        <circle cx="30" cy="86" r="2.6" fill="#d8b4fe" />
      </g>
      <g className="luz-arbol-parpadeo" style={styleDelay(0.2)}>
        <circle cx="46" cy="89" r="7" fill={`url(#${lightGlowId})`} />
        <circle cx="46" cy="89" r="2.6" fill="#fef08a" />
      </g>
      <g className="luz-arbol-parpadeo" style={styleDelay(1.25)}>
        <circle cx="60" cy="85" r="7" fill={`url(#${lightGlowId})`} />
        <circle cx="60" cy="85" r="2.6" fill="#e9d5ff" />
      </g>
      <g className="luz-arbol-parpadeo" style={styleDelay(0.45)}>
        <circle cx="71" cy="90" r="6.5" fill={`url(#${lightGlowId})`} />
        <circle cx="71" cy="90" r="2.4" fill="#c084fc" />
      </g>

      {/* Halo de luz de la estrella lila */}
      <circle
        cx="50"
        cy="14"
        r="16"
        fill={`url(#${starGlowId})`}
        className="estrella-lila-brillo"
        style={{ animationDelay: retraso }}
      />

      {/* Estrella lila en la punta */}
      <path
        d="M50 3 L53.1 10.2 L60.9 10.9 L55 16 L56.8 23.6 L50 19.6 L43.2 23.6 L45 16 L39.1 10.9 L46.9 10.2 Z"
        fill="#d8b4fe"
        stroke="#a855f7"
        strokeWidth="1"
        strokeLinejoin="round"
        className="estrella-lila-forma"
        style={{ animationDelay: retraso }}
      />
      <circle cx="50" cy="14" r="2.4" fill="#ffffff" fillOpacity="0.9" />
    </svg>
  );
}

function RenoNavidadSvg({ idSuffix, retraso }: { idSuffix: string; retraso: string }) {
  const noseGlowId = `nariz-lila-${idSuffix}`;
  const scarfPatternId = `bufanda-rayas-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 110 110"
      className="h-full w-auto overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={noseGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#faf5ff" stopOpacity="1" />
          <stop offset="30%" stopColor="#d8b4fe" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#a855f7" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7e22ce" stopOpacity="0" />
        </radialGradient>

        {/* Patrón de rayas blancas y púrpura para la bufanda */}
        <pattern
          id={scarfPatternId}
          width="10"
          height="10"
          patternTransform="rotate(35)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="5" height="10" fill="#ffffff" />
          <rect x="5" width="5" height="10" fill="#6d28d9" />
        </pattern>
      </defs>

      {/* Sombra suave */}
      <ellipse cx="52" cy="102" rx="26" ry="4" fill="#c4b5fd" fillOpacity="0.35" />

      {/* Patas traseras (fondo) */}
      <path d="M35 76 L32 97" stroke="#6f4320" strokeWidth="6" strokeLinecap="round" />
      <rect x="29" y="95" width="6.5" height="4.5" rx="1.5" fill="#432812" />

      {/* Pata delantera (fondo) */}
      <path d="M62 76 L64 97" stroke="#6f4320" strokeWidth="6" strokeLinecap="round" />
      <rect x="61" y="95" width="6.5" height="4.5" rx="1.5" fill="#432812" />

      {/* Cola */}
      <path d="M25 65 Q17 61 19 55 Q24 56 28 62 Z" fill="#8b5a2b" />
      <circle cx="20" cy="57" r="2.6" fill="#e7c6a5" />

      {/* Cuerpo color café */}
      <ellipse
        cx="48"
        cy="69"
        rx="23"
        ry="14"
        fill="#8b5a2b"
        stroke="#6f4320"
        strokeWidth="1.2"
      />
      {/* Panza ligeramente más clara */}
      <ellipse cx="48" cy="75" rx="14" ry="6" fill="#c69567" fillOpacity="0.7" />

      {/* Patas frontales y traseras (primer plano) */}
      <path d="M39 76 L38 98" stroke="#8b5a2b" strokeWidth="6.5" strokeLinecap="round" />
      <rect x="34.8" y="96" width="6.8" height="4.5" rx="1.5" fill="#432812" />

      <path d="M58 76 L60 98" stroke="#8b5a2b" strokeWidth="6.5" strokeLinecap="round" />
      <rect x="56.8" y="96" width="6.8" height="4.5" rx="1.5" fill="#432812" />

      {/* Cuello */}
      <path
        d="M55 64 L61 42 L74 46 L68 68 Z"
        fill="#8b5a2b"
        stroke="#6f4320"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />

      {/* Astas */}
      <g stroke="#5c3a21" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M62 29 Q57 17 50 10" />
        <path d="M56 18 L59 11" />
        <path d="M54 22 L46 20" />

        <path d="M71 28 Q75 15 80 8" />
        <path d="M75 16 L71 10" />
        <path d="M77 20 L85 18" />
      </g>

      {/* Orejas */}
      <ellipse
        cx="58"
        cy="32"
        rx="5.5"
        ry="3"
        transform="rotate(-25 58 32)"
        fill="#8b5a2b"
        stroke="#6f4320"
        strokeWidth="1"
      />
      <ellipse
        cx="76"
        cy="32"
        rx="5.5"
        ry="3"
        transform="rotate(20 76 32)"
        fill="#8b5a2b"
        stroke="#6f4320"
        strokeWidth="1"
      />

      {/* Cabeza y hocico color café */}
      <ellipse
        cx="70"
        cy="38"
        rx="13.5"
        ry="11"
        fill="#8b5a2b"
        stroke="#6f4320"
        strokeWidth="1.2"
      />
      <ellipse cx="81" cy="41" rx="9" ry="6.5" fill="#c69567" />

      {/* Ojo amigable */}
      <circle cx="71" cy="35.5" r="2.2" fill="#1e1035" />
      <circle cx="71.7" cy="34.8" r="0.7" fill="#ffffff" />

      {/* Bufanda rayada en blanco y púrpura */}
      {/* Punta colgante trasera */}
      <path
        d="M55 57 L47 73 L55 76 L62 60 Z"
        fill={`url(#${scarfPatternId})`}
        stroke="#4c1d95"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Cuello de la bufanda */}
      <rect
        x="55"
        y="48"
        width="18"
        height="9.5"
        rx="4.5"
        transform="rotate(14 64 53)"
        fill={`url(#${scarfPatternId})`}
        stroke="#4c1d95"
        strokeWidth="1.1"
      />
      {/* Punta colgante delantera */}
      <path
        d="M65 55 L69 75 L77 73 L72 54 Z"
        fill={`url(#${scarfPatternId})`}
        stroke="#4c1d95"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Halo luminoso de la nariz lila */}
      <circle
        cx="90"
        cy="39.5"
        r="12"
        fill={`url(#${noseGlowId})`}
        className="nariz-lila-brillo"
        style={{ animationDelay: retraso }}
      />

      {/* Nariz brillante lila */}
      <circle
        cx="90"
        cy="39.5"
        r="3.8"
        fill="#c084fc"
        stroke="#9333ea"
        strokeWidth="0.9"
        className="nariz-lila-forma"
        style={{ animationDelay: retraso }}
      />
      <circle cx="88.8" cy="38.2" r="1.2" fill="#ffffff" fillOpacity="0.9" />
    </svg>
  );
}

export function FondoNavideno() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Colinas nevadas suaves en la parte inferior */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-28 w-full opacity-75 sm:h-36"
      >
        <path
          d="M0 95 Q360 25 740 85 T1440 65 L1440 160 L0 160 Z"
          fill="#ede9fe"
          fillOpacity="0.65"
        />
        <path
          d="M0 120 Q420 65 880 115 T1440 95 L1440 160 L0 160 Z"
          fill="#ffffff"
          fillOpacity="0.85"
        />
      </svg>

      {ELEMENTOS_FONDO.map((el) => {
        const estilo: CSSProperties = {
          top: el.top,
          bottom: el.bottom,
          left: el.left,
          right: el.right,
          height: `${el.alturaCm}cm`,
          maxHeight: "3cm",
          transform: el.voltear ? "scaleX(-1)" : undefined,
        };

        return (
          <div
            key={el.id}
            style={estilo}
            className={`absolute opacity-90 ${
              el.soloEscritorio ? "hidden md:block" : "block"
            }`}
          >
            {el.tipo === "arbol" ? (
              <ArbolNavidadSvg idSuffix={el.id} retraso={el.retraso ?? "0s"} />
            ) : (
              <RenoNavidadSvg idSuffix={el.id} retraso={el.retraso ?? "0s"} />
            )}
          </div>
        );
      })}
    </div>
  );
}
