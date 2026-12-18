import { randomUUID } from "crypto";
import type { CartaGuardada, CartaInput } from "./santa";

const MAX_CARTAS_EN_MEMORIA = 50;

const globalParaStore = globalThis as typeof globalThis & {
  __cartasSantaStore?: CartaGuardada[];
};

function obtenerListaInterna(): CartaGuardada[] {
  if (!globalParaStore.__cartasSantaStore) {
    globalParaStore.__cartasSantaStore = [];
  }
  return globalParaStore.__cartasSantaStore;
}

/**
 * Almacena una carta enviada junto con la respuesta de Santa en memoria del servidor.
 */
export function guardarCarta(
  entrada: CartaInput,
  respuesta: string
): CartaGuardada {
  const registro: CartaGuardada = {
    id: randomUUID(),
    nombre: entrada.nombre,
    edad: entrada.edad,
    ciudad: entrada.ciudad,
    carta: entrada.carta,
    respuesta,
    creadaEn: new Date().toISOString(),
  };

  const lista = obtenerListaInterna();
  lista.unshift(registro);

  if (lista.length > MAX_CARTAS_EN_MEMORIA) {
    lista.length = MAX_CARTAS_EN_MEMORIA;
  }

  return registro;
}

/**
 * Devuelve una copia de las cartas recientes ordenadas de la más nueva a la más antigua.
 */
export function obtenerCartasRecientes(): CartaGuardada[] {
  return [...obtenerListaInterna()];
}
