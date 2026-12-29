export function validCalendarDate(s:unknown):boolean;
export function teamOrigin(id:string,tab?:string):string;
export function calendarOrigin(options?:{team?:string;mode?:string;week?:string;period?:string;from?:string;until?:string}):string;
export function matchHref(id:string,origin?:string):string;
export function matchReturn(origin:unknown,teamId:string,scored:boolean,teamName?:string,teamPath?:string):{href:string;label:string};
