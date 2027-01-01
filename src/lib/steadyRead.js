// Protège la base quand elle est lente : une seule lecture à la fois par sujet, une pause
// après un échec, et la dernière valeur connue à la place d'une page vide.
export const PAUSE_MS=10*1000;
export const LAST_MS=24*60*60*1000;
export function createSteady(clock=Date.now){
 const running=new Map(),failed=new Map(),last=new Map();
 const keep=(key,entry)=>{const old=last.get(key);if(!old||old.at<=entry.at)last.set(key,entry);};
 return {
  load(key,read){
   const current=running.get(key);if(current)return current;
   if(clock()-(failed.get(key)??-Infinity)<PAUSE_MS)return Promise.reject(Error('Base en pause'));
   const job=(async()=>{try{const value=await read();failed.delete(key);keep(key,{at:clock(),value});return value;}catch(e){failed.set(key,clock());throw e;}finally{running.delete(key);}})();
   running.set(key,job);return job;
  },
  async serve(key,read){
   try{return await read(entry=>keep(key,entry));}
   catch(e){const entry=last.get(key);if(entry&&clock()-entry.at<=LAST_MS)return entry.value;throw e;}
  }
 };
}
