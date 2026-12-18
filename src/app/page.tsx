"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { BuzonPostal, type PestanaBuzon } from "@/components/BuzonPostal";
import { FondoNavideno } from "@/components/FondoNavideno";
import { FormularioCarta } from "@/components/FormularioCarta";
import { NieveSutil } from "@/components/NieveSutil";
import {
  MAX_CARTA_LENGTH,
  MAX_EDAD,
  MIN_EDAD,
  parsearEdad,
  type CartaReciente,
  type PostalSanta,
} from "@/lib/santa";

interface ApiCartasGetResponse {
  cartas?: CartaReciente[];
}

interface ApiCartaPostResponse {
  carta?: PostalSanta;
  respuesta?: string;
  error?: string;
}

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [postalActual, setPostalActual] = useState<PostalSanta | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaReciente[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);

  const cargarCartasRecientes = useCallback(async () => {
    try {
      const respuesta = await fetch("/api/cartas", { cache: "no-store" });
      if (!respuesta.ok) return;
      const datos = (await respuesta.json()) as ApiCartasGetResponse;
      if (Array.isArray(datos.cartas)) {
        setCartasRecientes(datos.cartas);
      }
    } catch {
      // Silencioso en carga inicial; se reintenta al abrir la pestaña o enviar
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    void cargarCartasRecientes();
  }, [cargarCartasRecientes]);

  async function manejarEnvio(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const edadLimpia = edad.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !edadLimpia || !ciudadLimpia || !cartaLimpia) {
      setError(
        "Por favor completa tu nombre, tu edad, tu ciudad y tu carta para Santa antes de enviar."
      );
      return;
    }

    const edadValida = parsearEdad(edadLimpia);
    if (edadValida === null) {
      setError(
        `Por favor ingresa una edad válida entre ${MIN_EDAD} y ${MAX_EDAD} años.`
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setError(
        `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`
      );
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");

    try {
      const respuesta = await fetch("/api/carta", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre: nombreLimpio,
          edad: edadValida,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const datos = (await respuesta.json()) as ApiCartaPostResponse;
      const textoRespuesta = datos.respuesta ?? datos.carta?.respuesta;

      if (!respuesta.ok || !textoRespuesta) {
        setError(
          datos.error ??
            "No pudimos entregar tu carta en este momento. Inténtalo de nuevo."
        );
        return;
      }

      const postalRecibida: PostalSanta = datos.carta
        ? { ...datos.carta, respuesta: textoRespuesta }
        : {
            id: crypto.randomUUID(),
            nombre: nombreLimpio,
            edad: edadValida,
            ciudad: ciudadLimpia,
            carta: cartaLimpia,
            respuesta: textoRespuesta,
            createdAt: new Date().toISOString(),
          };

      const resumenReciente: CartaReciente = {
        id: postalRecibida.id,
        nombre: postalRecibida.nombre,
        ciudad: postalRecibida.ciudad,
        respuesta: postalRecibida.respuesta,
        createdAt: postalRecibida.createdAt,
        ...(postalRecibida.personalidad !== undefined
          ? { personalidad: postalRecibida.personalidad }
          : {}),
      };

      setPostalActual(postalRecibida);
      setCartasRecientes((previas) =>
        [
          resumenReciente,
          ...previas.filter((item) => item.id !== resumenReciente.id),
        ].slice(0, 20)
      );
      setCarta("");
    } catch {
      setError(
        "Ocurrió un problema de conexión con el Polo Norte. Intenta nuevamente."
      );
    } finally {
      setEnviando(false);
    }
  }

  function manejarCambiarPestana(pestana: PestanaBuzon) {
    setPestanaActiva(pestana);
    if (pestana === "recientes") {
      setCargandoRecientes(true);
      void cargarCartasRecientes();
    }
  }

  function manejarSeleccionCarta(seleccionada: CartaReciente) {
    setPostalActual(seleccionada);
    setPestanaActiva("postal");
  }

  return (
    <>
      <FondoNavideno />
      <NieveSutil />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <header className="mb-8 text-center lg:mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-300/70 bg-[#ede8f7]/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-violet-900 shadow-sm">
          <span aria-hidden="true" className="text-amber-600">
            ✦
          </span>
          <span>Edición Borahae • Polo Norte</span>
          <span aria-hidden="true" className="text-amber-600">
            ✦
          </span>
        </div>

        <h1 className="mt-4 font-[family-name:var(--font-serif)] text-3xl font-extrabold tracking-tight text-[#1e1035] sm:text-5xl">
          La Correspondencia de Santa
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#4c3a69] sm:text-base">
          Envía tus deseos navideños al taller del Polo Norte y recibe al instante
          una postal cálida firmada por Santa Claus.
        </p>
      </header>

      <div className="grid flex-1 grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
        <FormularioCarta
          nombre={nombre}
          edad={edad}
          ciudad={ciudad}
          carta={carta}
          enviando={enviando}
          error={error}
          onNombreChange={setNombre}
          onEdadChange={setEdad}
          onCiudadChange={setCiudad}
          onCartaChange={setCarta}
          onSubmit={manejarEnvio}
        />

        <BuzonPostal
          pestanaActiva={pestanaActiva}
          onCambiarPestana={manejarCambiarPestana}
          enviando={enviando}
          postalActual={postalActual}
          cartasRecientes={cartasRecientes}
          cargandoRecientes={cargandoRecientes}
          onSeleccionarCarta={manejarSeleccionCarta}
        />
      </div>

      <footer className="mt-10 border-t border-violet-200/70 pt-5 text-center text-xs text-[#4c3a69]">
        Oficina Postal del Polo Norte • Hecho con espíritu navideño y magia púrpura
      </footer>
      </main>
    </>
  );
}
