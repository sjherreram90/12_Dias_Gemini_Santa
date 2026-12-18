import { Firestore } from "@google-cloud/firestore";

let dbInstance: Firestore | null = null;

/**
 * Devuelve una instancia singleton de Firestore autenticada mediante ADC.
 * Uso exclusivo en el servidor.
 */
export function getFirestore(): Firestore {
  if (!dbInstance) {
    dbInstance = new Firestore({
      projectId: process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-tkvkq6",
    });
  }
  return dbInstance;
}
