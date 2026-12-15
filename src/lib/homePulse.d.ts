import type {SiteMatch} from './site';
import type {Stage} from './stageContent';
export function parisDay(now?:Date):string;
export function shiftDay(day:string,offset:number):string;
export function homePulse(matches:SiteMatch[],day:string):{results:SiteMatch[];upcoming:SiteMatch[];awaiting:number;recentFrom:string;upcomingTo:string;focus:'results'|'upcoming'};
export function activeStages(stages:Stage[],day:string):Stage[];
