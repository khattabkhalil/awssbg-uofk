export type EventStatus =
  | "open"
  | "almost"
  | "closed"
  | "upcoming"
  | "completed"
  | "today"
  | "cancelled"
  | "postponed";

export type CoverVariant =
  | "navy"
  | "purple"
  | "steel"
  | "dusk"
  | "slate"
  | "plum"
  | "forest";

export type CoverIcon = "serverless" | "book" | "containers";

export interface EventMetaInfo {
  date: string;
  weekday?: string;
  time: string;
  location: string;
  audience?: string;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  status: EventStatus;
  coverVariant?: CoverVariant;
  coverIcon?: CoverIcon;
  dateBadge: { month: string; day: string };
  meta: EventMetaInfo;
}
