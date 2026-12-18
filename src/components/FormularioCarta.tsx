"use client";

import { FormEvent } from "react";
import {
  MAX_CARTA_LENGTH,
  MAX_CIUDAD_LENGTH,
  MAX_EDAD,
  MAX_NOMBRE_LENGTH,
  MIN_EDAD,
} from "@/lib/santa";

interface SugerenciaRapida {
  etiqueta: string;
  texto: string;
}

const SUGERENCIAS_RAPIDAS: SugerenciaRapida[] = [
  {
    etiqueta: "Salud y familia",
    texto:
      "Querido Santa, este año deseo mucha salud, alegría y momentos inolvidables junto a mi familia y las personas que quiero.",
  },
  {
    etiqueta: "Navidad Borahae",
    texto:
      "Querido Santa, gracias por la música que me dio fuerzas este año. Deseo una Navidad llena de esperanza, amistad y luces púrpura.",
  },
  {
    etiqueta: "Metas y esfuerzo",
    texto:
      "Querido Santa, me esforcé mucho en mis proyectos durante todo el año y me encantaría recibir una sorpresa especial bajo el árbol.",
  },
  {
    etiqueta: "Paz para mi ciudad",
    texto:
      "Querido Santa, ojalá que esta Nochebuena tu trineo deje calidez, abrigo y sonrisas en cada hogar de mi ciudad.",
  },
];

interface FormularioCartaProps {
  nombre: string;
  edad: string;
  ciudad: string;
  carta: string;
  enviando: boolean;
  error: string | null;
  onNombreChange: (valor: string) => void;
  onEdadChange: (valor: string) => void;
  onCiudadChange: (valor: string) => void;
  onCartaChange: (valor: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function FormularioCarta({
  nombre,
  edad,
  ciudad,
  carta,
  enviando,
  error,
  onNombreChange,
  onEdadChange,
  onCiudadChange,
  onCartaChange,
  onSubmit,
}: FormularioCartaProps) {
  const restantes = MAX_CARTA_LENGTH - carta.length;
  const cercaDelLimite = restantes <= 60;

  function aplicarSugerencia(textoSugerido: string) {
    onCartaChange(textoSugerido.slice(0, MAX_CARTA_LENGTH));
  }

  return (
    <section
      aria-labelledby="titulo-formulario"
      className="rounded-3xl border border-violet-300/70 bg-[#ede8f7]/90 p-5 shadow-xl shadow-violet-950/10 backdrop-blur sm:p-7"
    >
      <div className="mb-6 flex items-start justify-between gap-4 border-b border-violet-300/50 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dfd6f2] px-3 py-1 text-xs font-semibold tracking-wide text-violet-900">
            <span aria-hidden="true">✦</span> Correo Aéreo al Polo Norte
          </span>
          <h2
            id="titulo-formulario"
            className="mt-2 font-[family-name:var(--font-serif)] text-2xl font-bold tracking-tight text-[#1e1035]"
          >
            Escribe tu carta
          </h2>
          <p className="mt-1 text-sm text-[#4c3a69]">
            Cuéntale a Santa tus deseos y los elfos llevarán tu sobre al instante.
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <label
              htmlFor="campo-nombre"
              className="mb-1.5 block text-sm font-semibold text-[#1e1035]"
            >
              Tu nombre
            </label>
            <input
              id="campo-nombre"
              name="nombre"
              type="text"
              required
              maxLength={MAX_NOMBRE_LENGTH}
              value={nombre}
              onChange={(e) => onNombreChange(e.target.value)}
              disabled={enviando}
              placeholder="Ej. Sofía Morales"
              className="w-full rounded-xl border border-violet-300/80 bg-[#f4f0fb]/90 px-3.5 py-2.5 text-sm text-[#1e1035] placeholder:text-violet-500/80 transition focus:border-violet-600 focus:bg-[#f7f4fd] focus:outline-none focus:ring-2 focus:ring-violet-500/25 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="campo-edad"
              className="mb-1.5 block text-sm font-semibold text-[#1e1035]"
            >
              Tu edad
            </label>
            <input
              id="campo-edad"
              name="edad"
              type="number"
              inputMode="numeric"
              required
              min={MIN_EDAD}
              max={MAX_EDAD}
              step={1}
              value={edad}
              onChange={(e) => onEdadChange(e.target.value)}
              disabled={enviando}
              placeholder="Ej. 8"
              className="w-full rounded-xl border border-violet-300/80 bg-[#f4f0fb]/90 px-3.5 py-2.5 text-sm text-[#1e1035] placeholder:text-violet-500/80 transition focus:border-violet-600 focus:bg-[#f7f4fd] focus:outline-none focus:ring-2 focus:ring-violet-500/25 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          <div className="sm:col-span-5">
            <label
              htmlFor="campo-ciudad"
              className="mb-1.5 block text-sm font-semibold text-[#1e1035]"
            >
              Tu ciudad
            </label>
            <input
              id="campo-ciudad"
              name="ciudad"
              type="text"
              required
              maxLength={MAX_CIUDAD_LENGTH}
              value={ciudad}
              onChange={(e) => onCiudadChange(e.target.value)}
              disabled={enviando}
              placeholder="Ej. Monterrey"
              className="w-full rounded-xl border border-violet-300/80 bg-[#f4f0fb]/90 px-3.5 py-2.5 text-sm text-[#1e1035] placeholder:text-violet-500/80 transition focus:border-violet-600 focus:bg-[#f7f4fd] focus:outline-none focus:ring-2 focus:ring-violet-500/25 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-violet-800">
              Sugerencias rápidas
            </span>
            <span className="text-xs text-[#4c3a69]">
              Toca una idea para comenzar
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {SUGERENCIAS_RAPIDAS.map((sugerencia) => {
              const activa = carta.trim() === sugerencia.texto;
              return (
                <button
                  key={sugerencia.etiqueta}
                  type="button"
                  disabled={enviando}
                  onClick={() => aplicarSugerencia(sugerencia.texto)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-violet-500/40 disabled:cursor-not-allowed disabled:opacity-60 ${
                    activa
                      ? "border-violet-700 bg-violet-700 text-white shadow-sm"
                      : "border-violet-300/80 bg-[#e3dbf4]/85 text-violet-950 hover:border-violet-400 hover:bg-[#d8ccf0]"
                  }`}
                >
                  {sugerencia.etiqueta}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="campo-carta"
              className="block text-sm font-semibold text-[#1e1035]"
            >
              Tu carta para Santa
            </label>
            <span
              aria-live="polite"
              className={`text-xs font-semibold tabular-nums ${
                cercaDelLimite ? "text-amber-700" : "text-[#4c3a69]"
              }`}
            >
              {carta.length} / {MAX_CARTA_LENGTH}
            </span>
          </div>

          <textarea
            id="campo-carta"
            name="carta"
            required
            rows={5}
            maxLength={MAX_CARTA_LENGTH}
            value={carta}
            onChange={(e) => onCartaChange(e.target.value)}
            disabled={enviando}
            placeholder="Querido Santa, este año quiero pedir..."
            className="w-full resize-y rounded-2xl border border-violet-300/80 bg-[#f4f0fb]/90 px-4 py-3 text-sm leading-relaxed text-[#1e1035] placeholder:text-violet-500/80 transition focus:border-violet-600 focus:bg-[#f7f4fd] focus:outline-none focus:ring-2 focus:ring-violet-500/25 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-900"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#5b21b6] via-[#6d28d9] to-[#7c3aed] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-900/20 transition hover:from-[#4c1d95] hover:via-[#5b21b6] hover:to-[#6d28d9] focus:outline-none focus:ring-2 focus:ring-violet-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span aria-hidden="true">✉</span>
          <span>
            {enviando ? "Enviando..." : "Enviar carta al Polo Norte"}
          </span>
        </button>
      </form>
    </section>
  );
}
