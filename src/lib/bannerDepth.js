// Images posées devant le fond d'une bannière du carrousel. Mêmes règles que `bannerRelief.js` dans la Régie.
// Les positions sont des % d'un cadre aux proportions fixes : elles tombent au même endroit du fond sur tous les ordinateurs.
const bound=(v,min,max,fallback)=>{const n=v==null||v===''?NaN:Number(v);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;};
/** Du plus loin au plus près. x : centre ; y : bas de l'image, depuis le bas du cadre ; size : hauteur. p… : téléphone.
 * @param {{relief?:unknown}|undefined} banner
 * @returns {{src:string,x:number,y:number,size:number,alive:boolean,auto:boolean,px:number,py:number,psize:number,depth:number}[]} */
export function bannerLayers(banner){
 const list=(Array.isArray(banner?.relief)?banner.relief:[]).filter(l=>typeof l?.url==='string'&&/^(https:\/\/|\/(?![\/\\]))[^\s\\]+$/.test(l.url)).slice(0,3);
 const rows=list.map(l=>({src:l.url,x:bound(l.x,-20,120,72),y:bound(l.y,-60,100,0),size:bound(l.size,10,200,88),alive:l.alive!==false}));
 const middle=rows.reduce((n,r)=>n+r.x,0)/(rows.length||1);
 return rows.map((r,i)=>({...r,auto:list[i].psize==null,px:bound(list[i].px,-20,120,bound(50+(r.x-middle)*1.5,0,100,50)),py:bound(list[i].py,-60,100,0),psize:bound(list[i].psize,10,200,86),depth:rows.length===1?2:i+1}));
}
/** Cadrage du fond, en % : 0 % garde le haut (ou la gauche), 100 % le bas (ou la droite). */
export function focalPoint(position){
 const named={center:[50,50],top:[50,0],bottom:[50,100],left:[0,50],right:[100,50]},m=/^(\d+)% (\d+)%$/.exec(position||'');
 return m?[Number(m[1]),Number(m[2])]:named[position]||[50,50];
}
/** Position de la souris dans le carrousel, de -1 à 1. */
export const pointerShift=(point,start,length)=>length>0?Math.max(-1,Math.min(1,((point-start)/length)*2-1)):0;
