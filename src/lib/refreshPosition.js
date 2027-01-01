// Rafraîchir une page. Le navigateur se replace d'après l'écran de chargement, plus court que la page : il s'arrêtait au mauvais endroit
// (l'accueil descendait de 290 px). Ici, l'accueil repart tout en haut et les autres pages reviennent exactement où elles étaient.
// Exécuté tel quel dans la page, avant l'affichage : rien d'extérieur à la fonction n'est accessible.
function keepPosition(){
 try{
  const key='ah-position',path=location.pathname;
  addEventListener('pagehide',()=>{try{sessionStorage.setItem(key,JSON.stringify([location.pathname,Math.round(scrollY)]));}catch{}});
  if(performance.getEntriesByType('navigation')[0]?.type!=='reload'||location.hash)return;
  const saved=JSON.parse(sessionStorage.getItem(key)||'[]'),y=path!=='/'&&saved[0]===path?saved[1]:0,start=Date.now();
  let moved=false;const stop=()=>{moved=true;};
  for(const e of ['wheel','touchstart','pointerdown','keydown'])addEventListener(e,stop,{once:true,passive:true});
  // Le navigateur se replace une ou plusieurs fois pendant le chargement : on tient la bonne position jusqu'à une seconde après,
  // ou jusqu'au premier geste de la personne.
  let ready=0;
  const hold=()=>{
   if(moved||location.pathname!==path||Date.now()-start>8000)return;
   if(!ready&&document.readyState==='complete'&&!document.querySelector('.ah-club-loader'))ready=Date.now();
   if(Math.abs(scrollY-y)>1&&document.documentElement.scrollHeight-innerHeight>=y)scrollTo({top:y,behavior:'instant'});
   if(!ready||Date.now()-ready<1000)requestAnimationFrame(hold);
  };
  hold();
 }catch{}
}
export const refreshScript=`(${keepPosition.toString()})()`;
