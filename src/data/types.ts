export type Hand = "droitier" | "gaucher";

export type Position =
  | "gardien"
  | "ailier"
  | "arrière"
  | "demi-centre"
  | "pivot";

export interface Player {
  firstName: string;
  lastName: string;
  number: number;
  position: Position;
  age: number;
  heightCm: number;
  weightKg: number;
  hand: Hand;
  isCaptain?: boolean;
  /** Not every player has a confirmed real photo yet — falls back to an initials avatar. */
  photoUrl?: string;
}

export interface StaffMember {
  firstName: string;
  lastName: string;
  role: string;
  /** Not every staff member has a confirmed real photo yet — falls back to an initials avatar. */
  photoUrl?: string;
}

export interface TrainingSlot {
  day: string;
  start: string;
  end: string;
}

export interface Team {
  slug: string;
  name: string;
  category: string;
  level: string;
  season: string;
  isFlagship: boolean;
  venue: string;
  trainingSlots: TrainingSlot[];
  teamPhotoUrl: string;
  staff: StaffMember[];
  players: Player[];
  coachQuote?: string;
  /** Score'n'co widget IDs (https://widgets.scorenco.com) for live results, when available. */
  scorencoPreviousNextWidgetId?: string;
  scorencoRankingWidgetId?: string;
}

export type TeamGroup = "feminines" | "masculins" | "loisirs";

export interface TeamSummary {
  slug: string;
  name: string;
  level: string;
  group: TeamGroup;
  isFlagship: boolean;
  photoUrl?: string;
  /** Used as a fallback visual (centered, large) for teams without a team photo. */
  shieldUrl?: string;
  hoverTagline?: string;
  /** Short one-line pitch, used on the home "équipes phares" cards. */
  summary?: string;
  /** Set once the team's dedicated page exists. */
  href?: string;
}

export interface NewsItem {
  featured?: boolean;
  category?: string;
  source?: string;
  pages?: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  imageUrl: string;
}

export interface Partner {
  categoryId?: string;
  categoryLabel?: string;
  categoryOrder?: number;
  categoryRanked?: boolean;
  categoryActive?: boolean;
  categoryColor?: string;
  tier?: "major"|"premium"|"standard";
  featured?: boolean;
  id?: string;
  slug?: string;
  name: string;
  website?: string;
  /** Not every partner has a logo file yet — falls back to a text badge with the name. */
  logoUrl?: string;
}

export interface MatchSummary {
  teamName: string;
  opponent: string;
  date: string;
  time: string;
  venue: string;
  isHome: boolean;
}
