"use client";

import {
  PERSONALIDAD_ETIQUETAS,
  type CartaReciente,
  type PostalSanta,
} from "@/lib/santa";

export type PestanaBuzon = "postal" | "recientes";

interface BuzonPostalProps {
  pestanaActiva: PestanaBuzon;
  onCambiarPestana: (pestana: PestanaBuzon) => void;
  enviando: boolean;
  postalActual: PostalSanta | null;
  cartasRecientes: CartaReciente[];
  cargandoRecientes: boolean;
  onSeleccionarCarta: (carta: CartaReciente) => void;
}

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-MX", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function BuzonPostal({
  pestanaActiva,
  onCambiarPestana,
  enviando,
  postalActual,
  cartasRecientes,
  cargandoRecientes,
  onSeleccionarCarta,
}: BuzonPostalProps) {
  return (
    <section
      aria-labelledby="titulo-buzon"
      className="flex flex-col rounded-3xl border border-violet-300/70 bg-[#ede8f7]/90 p-5 shadow-xl shadow-violet-950/10 backdrop-blur sm:p-7"
    >
      <div className="mb-5 flex flex-col gap-4 border-b border-violet-300/50 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 px-3 py-1 text-xs font-semibold tracking-wide text-amber-900">
            <span aria-hidden="true">★</span> Buzón Postal Navideño
          </span>
          <h2
            id="titulo-buzon"
            className="mt-2 font-[family-name:var(--font-serif)] text-2xl font-bold tracking-tight text-[#1e1035]"
          >
            Respuesta del Polo Norte
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Opciones del buzón postal"
          className="inline-flex rounded-2xl border border-violet-300/80 bg-[#e2daf3]/90 p-1"
        >
          <button
            type="button"
            role="tab"
            id="tab-postal"
            aria-selected={pestanaActiva === "postal"}
            aria-controls="panel-postal"
            onClick={() => onCambiarPestana("postal")}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              pestanaActiva === "postal"
                ? "bg-[#5b21b6] text-white shadow-sm"
                : "text-violet-950 hover:bg-violet-100"
            }`}
          >
            Postal de Santa
          </button>

          <button
            type="button"
            role="tab"
            id="tab-recientes"
            aria-selected={pestanaActiva === "recientes"}
            aria-controls="panel-recientes"
            onClick={() => onCambiarPestana("recientes")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              pestanaActiva === "recientes"
                ? "bg-[#5b21b6] text-white shadow-sm"
                : "text-violet-950 hover:bg-violet-100"
            }`}
          >
            <span>Cartas recientes</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                pestanaActiva === "recientes"
                  ? "bg-white/20 text-white"
                  : "bg-violet-200/80 text-violet-950"
              }`}
            >
              {cartasRecientes.length}
            </span>
          </button>
        </div>
      </div>

      {pestanaActiva === "postal" ? (
        <div
          id="panel-postal"
          role="tabpanel"
          aria-labelledby="tab-postal"
          className="flex flex-1 flex-col justify-center"
        >
          {enviando ? (
            <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-violet-300 bg-gradient-to-b from-[#e4dcf4]/85 to-[#efe7dd]/65 p-8 text-center">
              <div className="mb-4 flex h-16 w-16 animate-bounce items-center justify-center rounded-full bg-violet-700 text-2xl text-amber-300 shadow-lg shadow-violet-700/25">
                <span aria-hidden="true">🛷</span>
              </div>
              <p className="font-[family-name:var(--font-serif)] text-xl font-bold text-[#1e1035]">
                Los elfos están entregando tu carta...
              </p>
              <p className="mt-2 max-w-sm text-sm text-[#4c3a69]">
                Rodolfo ilumina la ruta mientras Santa prepara tu postal sellada desde el taller.
              </p>
            </div>
          ) : postalActual ? (
            <article className="borde-postal-borahae rounded-2xl p-2 shadow-md">
              <div className="rounded-xl bg-[#f3eef9] p-5 sm:p-6">
                <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-violet-300/60 pb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-violet-800">
                      Correo Oficial • Polo Norte
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-serif)] text-xl font-bold text-[#1e1035]">
                      Para {postalActual.nombre}
                      {postalActual.edad ? ` (${postalActual.edad} años)` : ""}
                    </h3>
                    <p className="text-xs font-medium text-[#4c3a69]">
                      Destino: {postalActual.ciudad} •{" "}
                      {formatearFecha(postalActual.createdAt)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div
                      aria-hidden="true"
                      className="flex h-14 w-12 flex-col items-center justify-center rounded-lg border-2 border-dashed border-amber-500 bg-gradient-to-br from-[#5b21b6] to-[#7c3aed] p-1 text-center text-white shadow-sm"
                    >
                      <span className="text-base leading-none text-amber-300">
                        ★
                      </span>
                      <span className="mt-1 text-[8px] font-bold uppercase tracking-wider">
                        N. Pole
                      </span>
                    </div>
                  </div>
                </div>

                <div className="whitespace-pre-line text-sm leading-relaxed text-[#1e1035] sm:text-[15px]">
                  {postalActual.respuesta}
                </div>

                {postalActual.carta && (
                  <div className="mt-6 rounded-xl border border-violet-300/60 bg-[#e6dff4]/75 p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-violet-900">
                      Tu carta enviada
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4c3a69]">
                      “{postalActual.carta}”
                    </p>
                  </div>
                )}
              </div>
            </article>
          ) : (
            <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-violet-300/80 bg-[#e5def4]/70 p-8 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-700 to-purple-900 text-2xl text-amber-300 shadow-md">
                <span aria-hidden="true">❄</span>
              </div>
              <h3 className="font-[family-name:var(--font-serif)] text-xl font-bold text-[#1e1035]">
                Tu buzón está listo
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#4c3a69]">
                Completa el formulario de la izquierda y presiona{" "}
                <strong className="font-semibold text-violet-950">
                  “Enviar carta al Polo Norte”
                </strong>{" "}
                para recibir aquí tu postal personalizada de Santa.
              </p>
            </div>
          )}
        </div>
      ) : (
        <div
          id="panel-recientes"
          role="tabpanel"
          aria-labelledby="tab-recientes"
          className="flex-1"
        >
          {cargandoRecientes ? (
            <div className="flex min-h-[340px] items-center justify-center text-sm font-medium text-[#4c3a69]">
              Cargando correspondencia reciente...
            </div>
          ) : cartasRecientes.length === 0 ? (
            <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-violet-300/80 bg-[#e5def4]/70 p-8 text-center">
              <p className="font-[family-name:var(--font-serif)] text-lg font-bold text-[#1e1035]">
                Aún no hay cartas en el buzón
              </p>
              <p className="mt-1.5 max-w-sm text-sm text-[#4c3a69]">
                Sé la primera persona en enviar una carta navideña al Polo Norte.
              </p>
            </div>
          ) : (
            <ul className="max-h-[480px] space-y-3 overflow-y-auto pr-1">
              {cartasRecientes.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-violet-300/70 bg-[#f3eef9]/85 p-4 transition hover:border-violet-400 hover:shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[#1e1035]">
                        {item.nombre}
                      </p>
                      <p className="text-xs font-medium text-violet-800">
                        {item.ciudad} • {formatearFecha(item.createdAt)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSeleccionarCarta(item)}
                      className="rounded-xl border border-violet-300 bg-[#e3dbf4] px-3 py-1.5 text-xs font-semibold text-violet-950 transition hover:bg-violet-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/40"
                    >
                      Ver postal
                    </button>
                  </div>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4c3a69]">
                    {item.respuesta}
                  </p>

                  {item.personalidad !== undefined && (
                    <div className="mt-2.5 flex items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-amber-300/80 bg-amber-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-amber-950">
                        Personalidad ({item.personalidad}/5):{" "}
                        {PERSONALIDAD_ETIQUETAS[item.personalidad]}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
