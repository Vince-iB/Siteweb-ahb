export function shuffle<T>(items:T[],random?:()=>number):T[];
export function drawNext<T>(items:T[],waiting:T[],shown:T[],size:number,random?:()=>number):{shown:T[];waiting:T[]};
