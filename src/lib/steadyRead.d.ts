type Entry={at:number;value:unknown};
export const PAUSE_MS:number;
export const LAST_MS:number;
export function createSteady(clock?:()=>number):{
 load<T>(key:string,read:()=>Promise<T>):Promise<T>;
 serve<T>(key:string,read:(keep:(entry:Entry)=>void)=>Promise<T>):Promise<T>;
};
