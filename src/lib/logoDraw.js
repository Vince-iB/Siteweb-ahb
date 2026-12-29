/** Mélange une copie de la liste. */
export function shuffle(items,random=Math.random){
 const out=[...items];
 for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
 return out;
}
/** Tire les logos suivants au hasard : tous passent une fois avant qu'un logo revienne,
 * et un logo encore à l'écran n'est repris que s'il n'y en a pas assez d'autres. */
export function drawNext(items,waiting,shown,size,random=Math.random){
 if(items.length<=size)return {shown:shuffle(items,random),waiting:[]};
 const next=waiting.slice(0,size);let rest=waiting.slice(size);
 if(next.length<size){
  const pool=shuffle(items.filter(x=>!next.includes(x)),random);
  const ordered=[...pool.filter(x=>!shown.includes(x)),...pool.filter(x=>shown.includes(x))];
  const added=ordered.slice(0,size-next.length);
  // Ceux du tour précédent encore affichés repassent en dernier dans le nouveau tour.
  rest=[...ordered.slice(added.length),...next];next.push(...added);
 }
 return {shown:next,waiting:rest};
}
