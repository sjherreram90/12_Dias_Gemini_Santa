export const MAX_NOMBRE_LENGTH = 80;
export const MAX_CIUDAD_LENGTH = 80;
export const MAX_CARTA_LENGTH = 500;
export const MIN_EDAD = 1;
export const MAX_EDAD = 120;

export interface CartaInput {
  nombre: string;
  edad: number;
  ciudad: string;
  carta: string;
}

export interface CartaGuardada extends CartaInput {
  id: string;
  respuesta: string;
  creadaEn: string;
}

export type NivelPersonalidad = 1 | 2 | 3 | 4 | 5;

export const PERSONALIDAD_ETIQUETAS: Record<NivelPersonalidad, string> = {
  1: "Santa",
  2: "Mamá Noel",
  3: "Rudolf",
  4: "No gusta pero pasa",
  5: "Grinch",
};

export function generarPersonalidad(): NivelPersonalidad {
  return (Math.floor(Math.random() * 5) + 1) as NivelPersonalidad;
}

export function normalizarPersonalidad(
  valor: unknown
): NivelPersonalidad | undefined {
  if (
    typeof valor === "number" &&
    Number.isInteger(valor) &&
    valor >= 1 &&
    valor <= 5
  ) {
    return valor as NivelPersonalidad;
  }
  return undefined;
}

export interface CartaReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
  personalidad?: NivelPersonalidad;
}

export interface PostalSanta extends CartaReciente {
  edad?: number;
  carta?: string;
}

/**
 * Normaliza y valida la edad como un número entero dentro del rango permitido.
 */
export function parsearEdad(valor: unknown): number | null {
  const texto =
    typeof valor === "number"
      ? String(valor)
      : typeof valor === "string"
        ? valor.trim()
        : "";

  if (!/^\d+$/.test(texto)) {
    return null;
  }

  const numero = Number(texto);
  if (!Number.isInteger(numero) || numero < MIN_EDAD || numero > MAX_EDAD) {
    return null;
  }

  return numero;
}

type PlantillaSanta = (datos: {
  nombre: string;
  ciudad: string;
  guiñoCarta: string;
}) => string;

const PLANTILLAS_SANTA: PlantillaSanta[] = [
  ({ nombre, ciudad, guiñoCarta }) =>
    `Querido/a ${nombre},

¡Ho, ho, ho! Muchas gracias por tu hermosa carta enviada desde ${ciudad}. Esta mañana llegó a mi escritorio cubierta de escarcha brillante y la leí junto a la chimenea mientras tomaba chocolate caliente.

${guiñoCarta}

Los elfos del taller ya están envolviendo ilusiones con lazos violetas y dorados, mientras Rodolfo entrena su nariz luminosa para guiar nuestro trineo por el cielo estrellado rumbo a ${ciudad}. Sigue contagiando tu alegría y tu luz a quienes te rodean.

Con todo mi cariño navideño,
Santa Claus`,

  ({ nombre, ciudad, guiñoCarta }) =>
    `Estimado/a ${nombre} en ${ciudad},

Te agradezco de corazón por tomarte el tiempo de escribirme esta carta tan especial. Cada palabra tuya llenó de música y entusiasmo nuestro rincón postal del Polo Norte.

${guiñoCarta}

Mis elfos revisaron con una sonrisa tu mensaje y ya preparan un espacio especial en el trineo. Rodolfo está descansando junto al pesebre mágico para tener toda su energía lista la noche de Navidad y sobrevolar ${ciudad} bajo la luna invernal.

Que la magia de estas fiestas brille contigo,
Santa Claus`,

  ({ nombre, ciudad, guiñoCarta }) =>
    `¡Saludos mágicos hasta ${ciudad}, ${nombre}!

Gracias por enviarme tu carta con tanta ilusión. Acabo de abrir tu sobre junto al buzón central y no sabes cuánto nos alegró saber de ti en esta temporada tan esperada.

${guiñoCarta}

Aquí en el taller, los elfos trabajan entre cascabeles, galletas de jengibre y polvo de estrellas, mientras pulimos los patines del trineo y Rodolfo ilumina la pista de nieve para nuestro gran viaje hacia ${ciudad}.

Con un abrazo cálido desde el Polo Norte,
Santa Claus`,

  ({ nombre, ciudad, guiñoCarta }) =>
    `Muy querido/a ${nombre},

¡Qué alegría recibir noticias tuyas desde ${ciudad}! Muchas gracias por compartir tus pensamientos y deseos conmigo en esta carta; aquí guardamos cada mensaje como un tesoro invernal.

${guiñoCarta}

Los elfos ya anotaron tu ciudad en la ruta principal del trineo, y Rodolfo no deja de practicar sus giros entre las auroras boreales para llegar puntual a ${ciudad}. Nunca dejes de creer en los pequeños gestos que hacen extraordinaria la Navidad.

Te desea unas fiestas inolvidables,
Santa Claus`,
];

function construirGuiñoCarta(carta: string): string {
  const texto = carta.toLowerCase();

  if (texto.includes("familia") || texto.includes("amigos") || texto.includes("salud")) {
    return "Me conmueve muchísimo ver que piensas con tanto amor en las personas que te rodean; ese espíritu generoso es el verdadero corazón de estas fiestas.";
  }

  if (texto.includes("música") || texto.includes("canción") || texto.includes("bts") || texto.includes("concierto")) {
    return "Incluso en el Polo Norte sabemos que la música que une corazones y pinta el invierno de púrpura convierte cualquier deseo en un recuerdo inolvidable.";
  }

  if (texto.includes("gracias") || texto.includes("agradec")) {
    return "Tu gratitud nos recuerda por qué la magia navideña sigue viva cada año y llena de energía a todo nuestro equipo.";
  }

  return "Leí con mucha atención cada deseo que plasmaste en tus líneas; se nota el cariño y la esperanza con la que escribiste tu mensaje.";
}

function seleccionarIndicePlantilla({ nombre, edad, ciudad, carta }: CartaInput): number {
  const semilla = `${nombre}|${edad}|${ciudad}|${carta}`;
  let acumulador = 0;

  for (let i = 0; i < semilla.length; i += 1) {
    acumulador = (acumulador * 31 + semilla.charCodeAt(i)) >>> 0;
  }

  return acumulador % PLANTILLAS_SANTA.length;
}

/**
 * Genera la carta de respuesta de Santa Claus a partir de plantillas festivas.
 * Punto de extensión único para sustituir en el futuro por una llamada a un modelo de IA.
 */
export function generarRespuesta({ nombre, edad, ciudad, carta }: CartaInput): string {
  const nombreLimpio = nombre.trim();
  const ciudadLimpia = ciudad.trim();
  const cartaLimpia = carta.trim();

  const indice = seleccionarIndicePlantilla({
    nombre: nombreLimpio,
    edad,
    ciudad: ciudadLimpia,
    carta: cartaLimpia,
  });

  const plantilla = PLANTILLAS_SANTA[indice];
  return plantilla({
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    guiñoCarta: construirGuiñoCarta(cartaLimpia),
  });
}
