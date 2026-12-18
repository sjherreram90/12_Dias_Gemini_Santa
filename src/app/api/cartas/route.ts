import { Timestamp } from "@google-cloud/firestore";
import { NextResponse } from "next/server";
import { getFirestore } from "@/lib/firestore";
import { normalizarPersonalidad, type CartaReciente } from "@/lib/santa";

export const dynamic = "force-dynamic";

const LIMITE_CARTAS_RECIENTES = 20;

function serializarCreatedAt(valor: unknown): string {
  if (valor instanceof Timestamp) {
    return valor.toDate().toISOString();
  }
  if (valor instanceof Date) {
    return valor.toISOString();
  }
  if (typeof valor === "string") {
    return valor;
  }
  return new Date(0).toISOString();
}

export async function GET() {
  try {
    const snapshot = await getFirestore()
      .collection("cartas")
      .orderBy("createdAt", "desc")
      .limit(LIMITE_CARTAS_RECIENTES)
      .select("nombre", "ciudad", "respuesta", "createdAt", "personalidad")
      .get();

    const cartas: CartaReciente[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      const personalidad = normalizarPersonalidad(data.personalidad);
      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        createdAt: serializarCreatedAt(data.createdAt),
        ...(personalidad !== undefined ? { personalidad } : {}),
      };
    });

    return NextResponse.json(
      { cartas },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (err) {
    console.error("Error al consultar las cartas recientes en Firestore:", err);
    return NextResponse.json(
      { error: "No pudimos cargar las cartas recientes en este momento." },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
