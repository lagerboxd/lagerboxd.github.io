export type Motif = "pint" | "coupe" | "wine" | "tiki" | "mic" | "record" | "disco" | "arcade" | "eight" | "whiskey";

export interface Photo {
  src: string;
  by: string;
  cap: string;
  page: string;
  lic?: string;
  /** True when the photo comes from the bar's own site. */
  own?: boolean;
  /** CSS object-position. */
  pos?: string;
}

export interface Bar {
  id: string;
  name: string;
  kind: string;
  motif: Motif;
  area: string;
  address?: string;
  lat: string;
  lon: string;
  site?: string;
  menu?: string;
  hours?: string;
  tags: string[];
  blurb: string;
  note?: string;
  photos?: Photo[];
}

/** A review shipped with the site, from src/data/reviews.ts. */
export interface Quote {
  bar: string;
  author: string;
  text: string;
  source?: string;
  url?: string;
  rating?: number;
  estimated?: boolean;
  sample?: boolean;
}

/** A visit logged by the visitor. */
export interface Entry {
  id: number;
  bar: string;
  date: string;
  rating: number;
  like: boolean;
  text: string;
}

export type Shelf = "been" | "liked" | "saved" | "favs";

export interface State extends Record<Shelf, string[]> {
  name: string;
  entries: Entry[];
  ratings: Record<string, number>;
}
