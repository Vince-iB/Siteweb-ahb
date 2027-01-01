import {unstable_cache} from 'next/cache';
import {pickRead} from './cachePolicy';
import {createSteady} from './steadyRead';
/** Étiquette commune : `api/rafraichir` oublie toutes ces lectures d'un coup. */
export const PUBLIC_TAG='ah-public';
type Entry<T>={at:number;value:T};
const steady=createSteady();
// Shared across visitors. `load` must throw on failure: an error is never stored.
// When the database is slow or down, the last known value is served instead (see steadyRead.js).
export async function cachedRead<T>(key:string,load:()=>Promise<T>):Promise<T>{
 const once=()=>steady.load(key,load);
 const read=unstable_cache(async():Promise<Entry<T>>=>({at:Date.now(),value:await once()}),['ah-public',key],{revalidate:300,tags:[PUBLIC_TAG]});
 return steady.serve(key,async keep=>{const entry=await read();keep(entry);return pickRead(entry,Date.now(),once);});
}
