import {unstable_cache} from 'next/cache';
import {pickRead} from './cachePolicy';
/** Étiquette commune : `api/rafraichir` oublie toutes ces lectures d'un coup. */
export const PUBLIC_TAG='ah-public';
type Entry<T>={at:number;value:T};
// Shared across visitors. `load` must throw on failure: an error is never stored.
export async function cachedRead<T>(key:string,load:()=>Promise<T>):Promise<T>{
 const read=unstable_cache(async():Promise<Entry<T>>=>({at:Date.now(),value:await load()}),['ah-public',key],{revalidate:60,tags:[PUBLIC_TAG]});
 return pickRead(await read(),Date.now(),load);
}
