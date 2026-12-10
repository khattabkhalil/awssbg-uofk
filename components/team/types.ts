// this is file will show us how we'll get response from the backend(schema)

export type PortraitVariant =
  | "navy"
  | "purple"
  | "dusk"
  | "steel"
  | "slate"
  | "plum"
  | "forest";

export type SocialType = "linkedin" | "github" | "email" | "twitter" | "instagram";

export interface SocialLink {
  type: SocialType;
  href: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  department: string;
  bio: string;
  portraitVariant: PortraitVariant;
  badgeLabel?: string;
  badgeIsLead?: boolean;
  skills?: string[];
  socials: SocialLink[];
  variant?: "default" | "lead";
}
