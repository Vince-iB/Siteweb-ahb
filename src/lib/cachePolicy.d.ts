export const MAX_AGE_MS:number;
export function pickRead<T>(entry:{at:number;value:T},now:number,load:()=>Promise<T>):Promise<T>;
