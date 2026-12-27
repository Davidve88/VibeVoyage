import type { Lang, Tri } from './taxonomy';

/** A personal welcome, shown when the link ends in ?for=<key>. */
export interface Dedication { h: Tri; b: Tri }

export interface City {
  name: Tri;
  /** Added to Google Maps searches. */
  mapName: string;
  center: [number, number];
  /** true: the map opens on the city, not zoomed out to fit the day trips. */
  focusCentre?: boolean;
  tagline: Tri;
  welcomeH: Tri;
  welcomeB: Tri;
  shareTitle: Tri;
  dedications: Record<string, Dedication>;
}

/** Order here is the order shown. The key is the URL part and the folder name for places and photos. */
export const CITIES = {
  barcelona: {
    name: { en: 'Barcelona', de: 'Barcelona', es: 'Barcelona' },
    mapName: 'Barcelona',
    center: [41.3874, 2.1686],
    tagline: {
      en: 'Handpicked places in Barcelona, chosen by David.',
      de: 'Handverlesene Orte in Barcelona, ausgesucht von David.',
      es: 'Lugares seleccionados de Barcelona, elegidos por David.',
    },
    welcomeH: { en: 'Welcome to Barcelona!', de: 'Willkommen in Barcelona!', es: '¡Bienvenido a Barcelona!' },
    welcomeB: {
      en: 'A small guide to places I love. There is no rush and no need to see everything: pick what feels right, take your time, and stop for a coffee whenever you like.',
      de: 'Ein kleiner Reiseführer mit Orten, die ich liebe. Es gibt keine Eile, und du musst nicht alles sehen: Such dir aus, was sich gut anfühlt, lass dir Zeit und gönn dir einen Kaffee, wann immer du magst.',
      es: 'Una pequeña guía de lugares que me encantan. No hay prisa ni hace falta verlo todo: elige lo que te apetezca, tómate tu tiempo y párate a tomar un café cuando quieras.',
    },
    shareTitle: { en: 'My Barcelona list', de: 'Meine Barcelona-Liste', es: 'Mi lista de Barcelona' },
    dedications: {
      noemi: {
        h: { en: 'Welcome to Barcelona, Noemi! ☀️', de: 'Willkommen in Barcelona, Noemi! ☀️', es: '¡Bienvenida a Barcelona, Noemi! ☀️' },
        b: {
          en: 'I put this little guide together just for you, with places I hope you will enjoy. There is no rush and no need to see everything: pick what feels right, take your time, and stop for a coffee whenever you like.',
          de: 'Ich habe diesen kleinen Reiseführer extra für dich zusammengestellt, mit Orten, die dir hoffentlich gefallen. Es gibt keine Eile, und du musst nicht alles sehen: Such dir aus, was sich gut anfühlt, lass dir Zeit und gönn dir einen Kaffee, wann immer du magst.',
          es: 'He preparado esta pequeña guía solo para ti, con lugares que espero que disfrutes. No hay prisa ni hace falta verlo todo: elige lo que te apetezca, tómate tu tiempo y párate a tomar un café cuando quieras.',
        },
      },
    },
  },
  catania: {
    name: { en: 'Catania', de: 'Catania', es: 'Catania' },
    mapName: 'Catania',
    center: [37.5045, 15.0855],
    focusCentre: true,
    tagline: {
      en: 'Handpicked places in Catania and around Etna, chosen by David.',
      de: 'Handverlesene Orte in Catania und rund um den Ätna, ausgesucht von David.',
      es: 'Lugares seleccionados de Catania y alrededor del Etna, elegidos por David.',
    },
    welcomeH: { en: 'Welcome to Catania!', de: 'Willkommen in Catania!', es: '¡Te damos la bienvenida a Catania!' },
    welcomeB: {
      en: 'A small guide to the city of lava stone, with Etna watching over it. There is no rush and no need to see everything: pick what feels right, take your time, and stop for a granita whenever you like.',
      de: 'Ein kleiner Reiseführer für die Stadt aus Lavastein, über die der Ätna wacht. Es gibt keine Eile, und du musst nicht alles sehen: Such dir aus, was sich gut anfühlt, lass dir Zeit und gönn dir eine Granita, wann immer du magst.',
      es: 'Una pequeña guía de la ciudad de piedra de lava, siempre bajo la mirada del Etna. No hay prisa ni hace falta verlo todo: elige lo que te apetezca, tómate tu tiempo y párate a tomar una granita cuando quieras.',
    },
    shareTitle: { en: 'My Catania list', de: 'Meine Catania-Liste', es: 'Mi lista de Catania' },
    dedications: {
      schatzi: {
        h: { en: 'Welcome to Catania, Schatzi! ☀️', de: 'Willkommen in Catania, Schatzi! ☀️', es: '¡Te doy la bienvenida a Catania, Schatzi! ☀️' },
        b: {
          en: 'Let’s wrap up the year by enjoying some warmth, adventure, and good food.',
          de: 'Lass uns das Jahr mit Wärme, Abenteuer und gutem Essen ausklingen lassen.',
          es: 'Cerremos el año disfrutando de un poco de calor, aventura y buena comida.',
        },
      },
    },
  },
} satisfies Record<string, City>;

export type CityId = keyof typeof CITIES;
export const CITY_IDS = Object.keys(CITIES) as CityId[];

/** Plain strings for one city and language (islands receive serialisable props). */
export function cityText(id: CityId, lang: Lang) {
  const c: City = CITIES[id];
  return {
    name: c.name[lang],
    title: `VibeVoyage · ${c.name[lang]}`,
    tagline: c.tagline[lang],
    welcomeH: c.welcomeH[lang],
    welcomeB: c.welcomeB[lang],
    shareTitle: c.shareTitle[lang],
    dedications: Object.fromEntries(Object.entries(c.dedications).map(([k, d]) => [k, { h: d.h[lang], b: d.b[lang] }])),
  };
}
