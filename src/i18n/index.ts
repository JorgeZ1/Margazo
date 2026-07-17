// Helper de i18n para Marganzo.
// Para activar inglés más adelante, basta con crear /en/ y usar getDictionary('en').
import es from "./es.json";
import en from "./en.json";

export type Locale = "es" | "en";

const dictionaries = { es, en } as const;

export function getDictionary(locale: Locale = "es") {
  return dictionaries[locale];
}

// Datos de contacto centralizados (usados por varios componentes y schema.org).
export const contacto = {
  nombre: "Marganzo Restaurante",
  telefono: "+52 981 811 3899",
  telefonoLink: "tel:+529818113899",
  whatsapp: "5219811249018",
  whatsappLink: "https://wa.me/5219811249018",
  // Mensajes contextuales: cada CTA usa uno diferente para que el staff
  // sepa de qué parte del sitio viene el cliente.
  whatsappReserva:
    "https://wa.me/5219811249018?text=Hola%20Marganzo%2C%20me%20gustar%C3%ADa%20hacer%20una%20reservaci%C3%B3n",
  whatsappEvento:
    "https://wa.me/5219811249018?text=Hola%20Marganzo%2C%20quiero%20cotizar%20un%20evento",
  whatsappMenu:
    "https://wa.me/5219811249018?text=Hola%20Marganzo%2C%20vi%20su%20carta%20y%20me%20gustar%C3%ADa%20reservar%20una%20mesa",
  whatsappInfo:
    "https://wa.me/5219811249018?text=Hola%20Marganzo%2C%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n",
  whatsappGrupo:
    "https://wa.me/5219811249018?text=Hola%20Marganzo%2C%20venimos%20en%20grupo%20y%20quisi%C3%A9ramos%20cotizar",
  whatsappEspecialidades:
    "https://wa.me/5219811249018?text=Hola%20Marganzo%2C%20quiero%20preguntar%20por%20las%20especialidades%20del%20d%C3%ADa",
  correo: "operaciones@marganzo.com",
  direccion: {
    calle: "Calle 8 No. 267",
    colonia: "Zona Centro",
    ciudad: "San Francisco de Campeche",
    estado: "Campeche",
    cp: "24000",
    pais: "México",
  },
  horario: "Lunes a Domingo, 7:00 a.m. — 11:00 p.m.",
  redes: {
    facebook: "https://www.facebook.com/MarganzoRestaurante",
    instagram: "https://www.instagram.com/marganzorestaurante",
    tripadvisor: "https://www.tripadvisor.com.mx",
  },
  geo: {
    latitud: 19.8431,
    longitud: -90.5349,
  },
};
