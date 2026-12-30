// Transitions du diaporama. Chaque fonction rend des images clés : aucune image préparée, tout est calculé pour la photo suivante.
const SLANT=18,CLAWS=4;
/** Quatre griffures : elles se tracent de haut en bas l'une après l'autre, puis s'ouvrent jusqu'à découvrir toute la photo.
 * @param {number} [thick] demi-épaisseur de la griffure, en % @returns {Keyframe[]} */
export function clawFrames(thick=1.3){
 const width=(100+SLANT)/CLAWS,ease=(/** @type {number} */t)=>1-(1-t)**3,steps=24;
 return Array.from({length:steps+1},(_,n)=>{
  const time=n/steps,strips=Array.from({length:CLAWS},(_,k)=>{
   const a=-SLANT+k*width,b=a+width,c=(a+b)/2;
   const drawn=ease(Math.min(1,Math.max(0,(time-k*.06)/.28))),open=ease(Math.min(1,Math.max(0,(time-.4-k*.04)/.46)));
   const mix=(/** @type {number} */from,/** @type {number} */to)=>from+(to-from)*open,at=(/** @type {number} */x,/** @type {number} */y)=>`${(x+SLANT*(1-y)).toFixed(2)}% ${(y*100).toFixed(2)}%`;
   const t=thick*drawn,mid=drawn/2,end=drawn;
   const s=[at(mix(c,a-.2),0),at(mix(c,b+.2),0),at(mix(c+t,b+.2),mid),at(mix(c,b+.2),end),at(mix(c,a-.2),end),at(mix(c-t,a-.2),mid)];
   return [...s,s[0]];
  });
  return {clipPath:`polygon(${strips.flat().join(',')})`,offset:time};
 });
}
const paw=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M16 14c5 0 9 6 9 10 0 4-3 5-5.500 4-2-.6-5-.6-7 0C10 29 7 28 7 24c0-4 4-10 9-10z"/><ellipse cx="6" cy="14" rx="2.700" ry="3.900" transform="rotate(-22 6 14)"/><ellipse cx="12" cy="7.500" rx="2.800" ry="4.200" transform="rotate(-7 12 7.500)"/><ellipse cx="20" cy="7.500" rx="2.800" ry="4.200" transform="rotate(7 20 7.500)"/><ellipse cx="26" cy="14" rx="2.700" ry="3.900" transform="rotate(22 26 14)"/></svg>')}")`;
/** @typedef {{name:string,duration:number,frames:Keyframe[],style?:Record<string,string>,gold?:boolean,easing?:string}} Transition */
/** @type {Transition[]} */
export const transitions=[
 {name:'griffe',duration:1250,frames:clawFrames(),gold:true},
 {name:'zoom',duration:900,easing:'cubic-bezier(.2,.7,.2,1)',frames:[{opacity:0,transform:'scale(1.35)',filter:'blur(14px)'},{opacity:1,transform:'none',filter:'blur(0)'}]},
 {name:'patte',duration:1300,style:{maskImage:paw,WebkitMaskImage:paw,maskRepeat:'no-repeat',WebkitMaskRepeat:'no-repeat',maskPosition:'50% 69%',WebkitMaskPosition:'50% 69%'},frames:[{maskSize:'0% auto',WebkitMaskSize:'0% auto',easing:'cubic-bezier(.2,1.4,.4,1)'},{maskSize:'34% auto',WebkitMaskSize:'34% auto',offset:.4,easing:'cubic-bezier(.7,0,.9,.6)'},{maskSize:'720% auto',WebkitMaskSize:'720% auto'}]},
 {name:'volet',duration:900,easing:'cubic-bezier(.7,0,.2,1)',frames:[{clipPath:'polygon(100% 0,100% 0,100% 100%,100% 100%)',transform:'translateX(7%)'},{clipPath:'polygon(-22% 0,100% 0,100% 100%,0 100%)',transform:'none'}]},
];
/** La griffe revient une fois sur deux : c'est la signature du club. @param {number} n @returns {Transition} */
export const transitionAt=n=>transitions[n%2?0:1+(n/2)%3];
/** Photo recadrée si elle a presque la forme du cadre, sinon entière sur fond flou : personne n'est coupé.
 * @param {number} photo @param {number} frame rapports largeur / hauteur */
export const fills=(photo,frame)=>photo/frame>.7&&photo/frame<1.45;
