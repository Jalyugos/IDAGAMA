export type SirahPeriod =
  | "Mekah"
  | "Hijrah"
  | "Madinah"
  | "Khulafaur Rasyidin";

export interface PgsdPedagogy {
  characterValue: string;
  sdAnalogy: string;
  discussionPrompt: string;
}

export interface SirahEvent {
  id: string;
  order: number;
  title: string;
  locationName: string;
  period: SirahPeriod;
  yearHijri: string;
  yearGregorian: string;
  coordinates: [number, number]; // [latitude, longitude]
  keyFigures: string[];
  summary: string;
  pgsdPedagogy: PgsdPedagogy;
}