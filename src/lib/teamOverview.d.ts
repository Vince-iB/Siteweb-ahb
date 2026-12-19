import type {SiteMatch} from './site';
export function teamSummary(matches:SiteMatch[]):{played:number;wins:number;draws:number;losses:number;goalsFor:number;goalsAgainst:number;unknown:number};
export function teamTab(value:unknown):'fiche'|'prochains'|'resultats'|'classement'|'stats'|'deplacements'|'infos';

export function orderedTeamCoaches<T extends {team_id:string;role:string;display_order?:number}>(coaches:T[],teamId:string):T[];
