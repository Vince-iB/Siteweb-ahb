import type {SiteMatch} from './site';
export function teamSummary(matches:SiteMatch[]):{played:number;wins:number;draws:number;losses:number;goalsFor:number;goalsAgainst:number;unknown:number};
export function teamTab(value:unknown):'fiche'|'prochains'|'resultats'|'classement'|'stats'|'deplacements';
