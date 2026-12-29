// Source unique du menu public : lue par l'en-tête et par la bande « précédente / en cours / suivante ».
/** @typedef {{title:string,href:string,group?:string,group_order?:number,sort_order?:number}} NavLink */
/** @typedef {{title:string,links:NavLink[],group:boolean}} MenuItem */
/** @type {(group:string,rows:string[])=>NavLink[]} */
const grouped=(group,rows)=>rows.map(x=>({title:x.split('|')[0],href:x.split('|')[1],group}));

/** @type {NavLink[]} */
export const defaultMenu=[...['Projet club|/projet-club','Organigramme|/organigramme','Installations|/installations','Conventions sportives|/conventions','Un club engagé|/un-club-engage','Nos labels|/labels','Contact|/contact'].map(x=>({title:x.split('|')[0],href:x.split('|')[1],group:'Le club'})),...grouped('La Tanière',['L’arbre des années|/taniere','Les grandes histoires|/taniere#histoires','Avis de recherche|/taniere#avis-de-recherche','Devinez l’année|/taniere#devinez','Le mur des anciens|/taniere#mur-des-anciens']),...grouped('Équipes & activités',['Toutes les équipes|/equipes','AH’KADÉMIE|/ahkademie','Seniors|/seniors','Loisirs|/loisirs','Beach Handball|/beach-hand','Entraînements|/entrainements','Stages|/stages-performance']),...grouped('Matchs & résultats',['Calendrier|/matchs','Résultats|/matchs?mode=resultats','Classements & stats|/equipes?vue=classement']),...grouped('La Horde',['Supporters|/supporters','Carte des déplacements|/la-horde','Le Grand Voyage|/la-horde/grand-voyage']),...grouped('Actualités',['Toutes les actualités|/actualites','Vie du club|/actualites?categorie=Vie%20du%20club','Paroles de coach|/actualites?categorie=Parole%20du%20coach','Revue de presse|/actualites?categorie=Article%20de%20presse']),...grouped('Partenaires',['Tous nos partenaires|/partenaires','Partenaires institutionnels|/partenaires?vue=institutionnels','Partenaires solidaires|/partenaires?vue=solidaires','Carte des partenaires|/partenaires?vue=carte']),{title:'Rejoindre le club',href:'/rejoindre'}];

/**
 * Entrées affichées, dans l'ordre du menu. Les adresses sont brutes : passer safeLink avant affichage.
 * @param {{navigation?:NavLink[],configured?:boolean,hordeMenu?:string}} [options]
 * @returns {MenuItem[]}
 */
export function siteMenu({navigation=[],configured=false,hordeMenu=''}={}){
 const legacy={'/projet-club':'Le club','/projet-club#histoire':'Le club','/organigramme':'Le club','/installations':'Le club','/un-club-engage':'Le club','/stages-performance':'Équipes & activités','/ahkademie':'Équipes & activités','/seniors':'Équipes & activités','/loisirs':'Équipes & activités','/beach-hand':'Équipes & activités','/entrainements':'Équipes & activités','/matchs':'Matchs & résultats','/paroles-coachs':''};
 const fallback=(!configured&&navigation.length)?[...navigation,...defaultMenu.filter(n=>['/projet-club#histoire','/entrainements','/organigramme','/installations','/matchs?mode=resultats','/stages-performance','/un-club-engage','/equipes','/equipes?vue=classement','/conventions','/la-horde','/la-horde/grand-voyage','/taniere','/contact','/rejoindre'].includes(n.href)&&!navigation.some(x=>x.href===n.href))]:navigation;
 const source=(fallback.length||configured?fallback:defaultMenu);
 const revised=source.filter(n=>n.href!=='/projet-club#histoire').map(n=>n.href==='/stages-performance'&&n.title==='Stages Performance'?{...n,title:'Stages'}:n.href==='/partenaires'?{...n,title:'Tous nos partenaires',group:'Partenaires'}:n.href.includes('categorie=Parole')?{...n,title:'Paroles de coach'}:n);
 if(!revised.some(n=>n.href==='/un-club-engage'))revised.push({title:'Un club engagé',href:'/un-club-engage',group:'Le club'});
 if(!revised.some(n=>n.href==='/labels'))revised.push({title:'Nos labels',href:'/labels',group:'Le club'});
 if(revised.some(n=>n.href==='/partenaires'))for(const n of defaultMenu.filter(n=>n.group==='Partenaires'))if(!revised.some(x=>x.href===n.href))revised.push(n);
 if(hordeMenu&&!revised.some(n=>n.href==='/supporters'))revised.push({title:hordeMenu,href:'/supporters',group:'La Horde',sort_order:900});
 const links=revised.filter(n=>(n.href!=='/supporters'||!!hordeMenu)&&(configured||n.href!=='/paroles-coachs'||!source.some(x=>x.href==='/actualites'))).map(n=>({...n,group:n.group||(!configured?legacy[n.href]:'')||'',href:n.href}));
 const items=[];
 links.forEach(n=>{if(n.group){const prev=items.find(i=>i.group&&i.title===n.group);if(prev)prev.links.push(n);else items.push({title:n.group,links:[n],group:true});}else items.push({title:n.title,links:[n],group:false});});
 return items;
}

/**
 * Place d'une adresse dans son sous-menu. Les liens vers un morceau de page (#) sont ignorés.
 * Renvoie null hors sous-menu ; previous et next sont null aux extrémités.
 * @param {MenuItem[]} items @param {string} pathname @param {string} [search]
 * @returns {{group:string,previous:NavLink|null,current:NavLink,next:NavLink|null}|null}
 */
export function menuNeighbors(items,pathname,search=''){
 const query=new URLSearchParams(search);let best=null,score=-1;
 for(const item of items.filter(i=>i.group)){
  const links=item.links.filter(n=>!n.href.includes('#'));
  links.forEach((n,k)=>{
   const [path,params='']=n.href.split('?');
   if(pathname!==path&&!pathname.startsWith(path+'/'))return;
   const wanted=[...new URLSearchParams(params)];
   if(!wanted.every(([key,value])=>query.get(key)===value))return;
   const value=path.length*100+wanted.length;
   if(value>score){score=value;best={group:item.title,previous:links[k-1]||null,current:n,next:links[k+1]||null};}
  });
 }
 return best;
}
