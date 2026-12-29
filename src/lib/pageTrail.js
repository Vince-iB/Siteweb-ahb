// Bande de bas de page : page précédente, en cours et suivante, dans l'ordre du menu public.
/** @typedef {{title:string,href:string,group:string}} TrailLink */
/**
 * Seules les pages du menu ont une bande : une fiche ou un article n'en a pas.
 * Les raccourcis vers un morceau de page (#) sont ignorés. Au bout d'un menu, on continue avec le menu voisin.
 * @param {{title:string,links:{title:string,href:string}[],group:boolean}[]} items @param {string} pathname @param {string} [search]
 * @returns {{previous:TrailLink|null,current:TrailLink,next:TrailLink|null}|null}
 */
export function pageTrail(items,pathname,search=''){
 const query=new URLSearchParams(search);
 const links=items.flatMap(item=>item.links.filter(n=>!n.href.includes('#')).map(n=>({title:n.title,href:n.href,group:item.group?item.title:''})));
 let at=-1,score=-1;
 links.forEach((n,i)=>{
  const [path,params='']=n.href.split('?');
  if(path!==(pathname.replace(/\/$/,'')||'/'))return;
  const wanted=[...new URLSearchParams(params)];
  if(wanted.length>score&&wanted.every(([key,value])=>query.get(key)===value)){score=wanted.length;at=i;}
 });
 return at<0?null:{previous:links[at-1]||null,current:links[at],next:links[at+1]||null};
}
