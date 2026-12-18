import { randomUUID } from "crypto";
import { GoogleGenAI } from "@google/genai";
import { FieldValue } from "@google-cloud/firestore";
import { NextResponse } from "next/server";
import { getFirestore } from "@/lib/firestore";
import {
  generarPersonalidad,
  MAX_CARTA_LENGTH,
  MAX_CIUDAD_LENGTH,
  MAX_EDAD,
  MAX_NOMBRE_LENGTH,
  MIN_EDAD,
  parsearEdad,
  type CartaInput,
  type PostalSanta,
} from "@/lib/santa";
import { obtenerCartasRecientes } from "@/lib/store";

export const dynamic = "force-dynamic";

const GEMINI_MODEL = "gemini-3.8-flash";
const VERTEX_PROJECT_ID = "gdp-event-tkvkq6";
const VERTEX_LOCATION = "global";

const ai = new GoogleGenAI({
  vertexai: true,
  project: VERTEX_PROJECT_ID,
  location: VERTEX_LOCATION,
});

interface CuerpoCartaRequest {
  nombre?: unknown;
  edad?: unknown;
  ciudad?: unknown;
  carta?: unknown;
}

function normalizarCampo(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
}

async function generarRespuestaSanta({
  nombre,
  edad,
  ciudad,
  carta,
}: CartaInput): Promise<string> {
  const result = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: [
      `Nombre: ${nombre}`,
      `Edad: ${edad} años`,
      `Ciudad: ${ciudad}`,
      `Carta para Santa:\n${carta}`,
    ].join("\n"),
    config: {
      systemInstruction: [
        "Eres Santa Claus respondiendo desde tu taller en el Polo Norte.",
        "Escribe una postal navideña cálida, mágica, cercana y emotiva en español.",
        "Se un santa con una personalidad descrita como sunshine, muy alegre, cariñoso y espontaneo",
        "Dirígete a la persona por su nombre, menciona su ciudad, adapta sutilmente tu calidez y vocabulario a su edad y responde de forma personalizada a lo que escribió en su carta.",
        "Puedes incluir detalles navideños breves (los elfos del taller, Rodolfo el reno, el trineo o el chocolate caliente) sin exagerar, mensiona solo uno y de forma breve.",
        "Mantén una extensión moderada (2 a 3 párrafos breves más un saludo y tu firma como Santa Claus).",
        "Devuelve únicamente el texto de la respuesta de Santa, sin formato Markdown.",
      ].join(" "),
      temperature: 0.8,
    },
  });

  const texto = result.text?.trim();
  if (!texto) {
    throw new Error("El modelo no devolvió texto en la respuesta.");
  }
  return texto;
}

export async function GET() {
  const cartas = obtenerCartasRecientes();
  return NextResponse.json(
    { cartas, total: cartas.length },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  let cuerpo: CuerpoCartaRequest;

  try {
    cuerpo = (await request.json()) as CuerpoCartaRequest;
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser un JSON válido." },
      { status: 400 }
    );
  }

  if (!cuerpo || typeof cuerpo !== "object") {
    return NextResponse.json(
      { error: "Datos de carta inválidos." },
      { status: 400 }
    );
  }

  const nombre = normalizarCampo(cuerpo.nombre);
  const ciudad = normalizarCampo(cuerpo.ciudad);
  const carta = normalizarCampo(cuerpo.carta);
  const edadVacia =
    cuerpo.edad === undefined ||
    cuerpo.edad === null ||
    (typeof cuerpo.edad === "string" && cuerpo.edad.trim() === "");

  if (!nombre || edadVacia || !ciudad || !carta) {
    return NextResponse.json(
      {
        error:
          "Por favor completa tu nombre, tu edad, tu ciudad y tu carta para Santa antes de enviar.",
      },
      { status: 400 }
    );
  }

  const edad = parsearEdad(cuerpo.edad);
  if (edad === null) {
    return NextResponse.json(
      {
        error: `Tu edad debe ser un número entero entre ${MIN_EDAD} y ${MAX_EDAD} años.`,
      },
      { status: 400 }
    );
  }

  const validaciones: Array<{ valor: string; max: number; etiqueta: string }> = [
    { valor: nombre, max: MAX_NOMBRE_LENGTH, etiqueta: "Tu nombre" },
    { valor: ciudad, max: MAX_CIUDAD_LENGTH, etiqueta: "Tu ciudad" },
    { valor: carta, max: MAX_CARTA_LENGTH, etiqueta: "Tu carta" },
  ];

  for (const { valor, max, etiqueta } of validaciones) {
    if (valor.length > max) {
      return NextResponse.json(
        { error: `${etiqueta} no puede superar los ${max} caracteres.` },
        { status: 400 }
      );
    }
  }

  let respuesta: string;
  try {
    respuesta = await generarRespuestaSanta({ nombre, edad, ciudad, carta });
  } catch (err) {
    console.error("Error al generar la respuesta de Santa con Vertex AI:", err);
    return NextResponse.json(
      {
        error:
          "No pudimos comunicarnos con el taller de Santa en este momento. Intenta de nuevo en unos instantes.",
      },
      { status: 502 }
    );
  }

  const personalidad = generarPersonalidad();
  let id: string = randomUUID();
  try {
    const docRef = await getFirestore().collection("cartas").add({
      nombre,
      edad,
      ciudad,
      carta,
      respuesta,
      personalidad,
      createdAt: FieldValue.serverTimestamp(),
    });
    id = docRef.id;
  } catch (err) {
    console.error("Error al guardar la carta en Firestore:", err);
  }

  const postal: PostalSanta = {
    id,
    nombre,
    edad,
    ciudad,
    carta,
    respuesta,
    personalidad,
    createdAt: new Date().toISOString(),
  };

  return NextResponse.json(
    {
      respuesta: postal.respuesta,
      carta: postal,
    },
    { status: 201 }
  );
}
