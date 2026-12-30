import type {SiteMatch} from './site';
import type {Stage} from './stageContent';
export function parisDay(now?:Date):string;
export function shiftDay(day:string,offset:number):string;
export function parisClock(now?:Date):string;
export function weekendStart(day:string):string;
export function elapsedFixture(m:SiteMatch,day:string,clock?:string):boolean;
export function homePulse(matches:SiteMatch[],day:string,clock?:string):{programme:SiteMatch[];results:SiteMatch[];groups:{side:string;label:string;matches:SiteMatch[]}[];saturday:string;sunday:string;announcementFrom:string;resultSaturday:string;resultSunday:string;resultFrom:string;resultTotal:number;scoreCount:number;weeks:{start:string;end:string;matches:SiteMatch[];groups:{side:string;label:string;matches:SiteMatch[]}[]}[];nextDate:string|null};
export function homeDisplayOrder(order:string[],studio?:boolean):string[];
export function ownResult(m:SiteMatch):{text:string;own:number;other:number;outcome:'win'|'loss'|'draw'|'unknown'}|null;
export function activeStages(stages:Stage[],day:string):Stage[];

export function resolveHomeSide(m:SiteMatch):'home'|'away'|'unknown';
