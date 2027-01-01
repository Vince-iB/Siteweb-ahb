// Source unique du menu public : lue par l'en-tête et par la bande « précédente / en cours / suivante ».
/** @typedef {{title:string,href:string,group?:string,group_order?:number,sort_order?:number}} NavLink */
/** @typedef {{title:string,links:NavLink[],group:boolean}} MenuItem */
/** @type {(group:string,rows:string[])=>NavLink[]} */
const grouped=(group,rows)=>rows.map(x=>({title:x.split('|')[0],href:x.split('|')[1],group}));

/** @type {NavLink[]} */
export const defaultMenu=[...['Projet club|/projet-club','Organigramme|/organigramme','Installations|/installations','Conventions sportives|/conventions','Comité Vaucluse|/comite-vaucluse','Un club engagé|/un-club-engage','Nos labels|/labels','Contact|/contact'].map(x=>({title:x.split('|')[0],href:x.split('|')[1],group:'Le club'})),...grouped('La Tanière',['L’arbre des années|/taniere','Les grandes histoires|/taniere#histoires','Avis de recherche|/taniere#avis-de-recherche','Devinez l’année|/taniere#devinez','Le mur des anciens|/taniere#mur-des-anciens']),...grouped('Équipes & activités',['Toutes les équipes|/equipes','AH’KADÉMIE|/ahkademie','Seniors|/seniors','Loisirs|/loisirs','Beach Handball|/beach-hand','Spécifique Gardien|/activites/specifique-gardien','Entraînements|/entrainements','Stages|/stages-performance']),...grouped('Matchs & résultats',['Calendrier|/matchs','Résultats|/matchs?mode=resultats','Classements & stats|/equipes?vue=classement']),...grouped('La Horde',['Supporters|/supporters','Carte des déplacements|/la-horde','Le Grand Voyage|/la-horde/grand-voyage']),...grouped('Actualités',['Toutes les actualités|/actualites','Vie du club|/actualites?categorie=Vie%20du%20club','Paroles de coach|/actualites?categorie=Parole%20du%20coach','Revue de presse|/actualites?categorie=Article%20de%20presse','Galerie photos|/galerie','Médiathèque|/mediatheque']),...grouped('Partenaires',['Tous nos partenaires|/partenaires','Partenaires institutionnels|/partenaires?vue=institutionnels','Partenaires solidaires|/partenaires?vue=solidaires','Carte des partenaires|/partenaires?vue=carte']),{title:'Rejoindre le club',href:'/rejoindre'}];

/** @typedef {{title:string,subtitle?:string,icon?:string,links:NavLink[]}} MenuSection */
/** @typedef {{title:string,subtitle?:string,primaryHref?:string,links:NavLink[],sections:MenuSection[],group:boolean}} PublicMenuItem */
function legacyMenu({navigation=[],configured=false,hordeMenu=''}={}){
 const legacy={'/projet-club':'Le club','/projet-club#histoire':'Le club','/organigramme':'Le club','/installations':'Le club','/un-club-engage':'Le club','/stages-performance':'Équipes & activités','/ahkademie':'Équipes & activités','/seniors':'Équipes & activités','/loisirs':'Équipes & activités','/beach-hand':'Équipes & activités','/entrainements':'Équipes & activités','/matchs':'Matchs & résultats','/paroles-coachs':''};
 const fallback=(!configured&&navigation.length)?[...navigation,...defaultMenu.filter(n=>['/projet-club#histoire','/entrainements','/organigramme','/installations','/matchs?mode=resultats','/stages-performance','/un-club-engage','/equipes','/equipes?vue=classement','/activites/specifique-gardien','/conventions','/comite-vaucluse','/la-horde','/la-horde/grand-voyage','/taniere','/galerie','/mediatheque','/contact','/rejoindre'].includes(n.href)&&!navigation.some(x=>x.href===n.href))]:navigation;
 const source=(fallback.length||configured?fallback:defaultMenu);
 const revised=source.filter(n=>n.href!=='/projet-club#histoire').map(n=>n.href==='/stages-performance'&&n.title==='Stages Performance'?{...n,title:'Stages'}:n.href==='/partenaires'?{...n,title:'Tous nos partenaires',group:'Partenaires'}:n.href.includes('categorie=Parole')?{...n,title:'Paroles de coach'}:n);
 if(!revised.some(n=>n.href==='/un-club-engage'))revised.push({title:'Un club engagé',href:'/un-club-engage',group:'Le club'});
 if(!revised.some(n=>n.href==='/comite-vaucluse'))revised.push({title:'Comité Vaucluse',href:'/comite-vaucluse',group:'Le club'});
 if(!revised.some(n=>n.href==='/labels'))revised.push({title:'Nos labels',href:'/labels',group:'Le club'});
 if(revised.some(n=>n.href==='/partenaires'))for(const n of defaultMenu.filter(n=>n.group==='Partenaires'))if(!revised.some(x=>x.href===n.href))revised.push(n);
 if(hordeMenu&&!revised.some(n=>n.href==='/supporters'))revised.push({title:hordeMenu,href:'/supporters',group:'La Horde',sort_order:900});
 const links=revised.filter(n=>(n.href!=='/supporters'||!!hordeMenu)&&(configured||n.href!=='/paroles-coachs'||!source.some(x=>x.href==='/actualites'))).map(n=>({...n,group:n.group||(!configured?legacy[n.href]:'')||'',href:n.href}));
 /** @type {MenuItem[]} */
 const items=[];
 links.forEach(n=>{if(n.group){const prev=items.find(i=>i.group&&i.title===n.group);if(prev)prev.links.push(n);else items.push({title:n.group,links:[n],group:true});}else items.push({title:n.title,links:[n],group:false});});
 return items;
}


const order=['Le Club','La Meute','Le Clan','Matchs et Résultats','Actualités'];
const descriptions={'Actualités':'L’écho du Clan'};
const menuLabels={'/seniors':'Les seniors','/loisirs':'Les loisirs','/beach-hand':'Le Beach Handball','/activites/specifique-gardien':'Spécifique Gardien','/entrainements':'Les entraînements','/stages-performance':'Nos stages'};
const groupAliases={'Le club':'Le Club','Le Club':'Le Club','La Meute':'La Meute','Équipes & activités':'La Meute','Matchs & résultats':'Matchs et Résultats','En Piste':'Matchs et Résultats','Matchs et Résultats':'Matchs et Résultats','La Horde':'Le Clan','La Tanière':'Le Clan','Partenaires':'Le Clan','Le Clan':'Le Clan','Actualités':'Actualités'};
const sectionOrder={
 'La Meute':[
  ['academy','AH’Kadémie','La relève','fa-graduation-cap'],
  ['senior','Seniors','La compétition','fa-people-group'],
  ['other','Le handball autrement','','fa-person-running'],
  ['training','Entraînement et perfectionnement','','fa-calendar-days'],
 ],
 'Le Clan':[
  ['horde','La Horde','Nos supporters','fa-flag'],
  ['taniere','La Tanière','Notre mémoire','fa-clock-rotate-left'],
  ['partners','Nos partenaires','Ceux qui nous soutiennent','fa-handshake'],
 ],
};
const academyLinks=[
 {title:'Les Louveteaux',href:'/ahkademie#louveteaux'},
 {title:'Les Éclaireurs',href:'/ahkademie#eclaireurs'},
 {title:'Les Chasseurs',href:'/ahkademie#chasseurs'},
];
const route=(href)=>href.split(/[?#]/)[0];
const routeGroup=(href,group)=>{
 const p=route(href);
 if(p==='/equipes'&&href.includes('vue=classement'))return 'Matchs et Résultats';
 if(['/equipes','/ahkademie','/seniors','/loisirs','/beach-hand','/entrainements','/stages-performance','/activites'].some(x=>p===x||p.startsWith(x+'/')))return 'La Meute';
 if(p==='/matchs'||p.startsWith('/matchs/'))return 'Matchs et Résultats';
 if(['/supporters','/la-horde','/taniere','/partenaires'].some(x=>p===x||p.startsWith(x+'/')))return 'Le Clan';
 if(['/actualites','/paroles-coachs','/galerie','/mediatheque'].some(x=>p===x||p.startsWith(x+'/')))return 'Actualités';
 if(['/projet-club','/organigramme','/installations','/conventions','/comite-vaucluse','/un-club-engage','/labels'].includes(p))return 'Le Club';
 return groupAliases[group]||'Le Club';
};
const sectionKey=(href,group)=>{
 const p=route(href);
 if(group==='La Meute'){
  if(p==='/ahkademie')return 'academy';
  if(p==='/seniors')return 'senior';
  if(['/loisirs','/beach-hand','/activites'].includes(p)||p.startsWith('/activites/'))return 'other';
  if(['/entrainements','/stages-performance'].includes(p))return 'training';
 }
 if(group==='Le Clan'){
  if(p==='/supporters'||p.startsWith('/la-horde'))return 'horde';
  if(p==='/taniere'||p.startsWith('/taniere/'))return 'taniere';
  if(p==='/partenaires'||p.startsWith('/partenaires/'))return 'partners';
 }
 return 'extra';
};

/** Regroupe les entrées CMS existantes, sans modifier leurs adresses, ni les réintroduire quand elles ont été masquées.
 * Les sections de la page AH’KADÉMIE sont des raccourcis, pas des pages supplémentaires.
 * @param {{navigation?:NavLink[],configured?:boolean,hordeMenu?:string}} [options]
 * @returns {PublicMenuItem[]}
 */
export function siteMenu(options={}){
 const previous=legacyMenu(options).flatMap(item=>item.links);
 const groups=new Map(order.map(title=>[title,[]]));
 const seen=new Set();
 let join;
 for(const n of previous){
  if(seen.has(n.href))continue;
  seen.add(n.href);
  if(n.href==='/contact')continue; // Contact reste dans le pied de page et la page Rejoindre.
  if(n.href==='/rejoindre'){join={...n,title:'Nous rejoindre',group:''};continue;}
  const title=routeGroup(n.href,n.group);
  groups.get(title).push({...n,title:menuLabels[n.href]||n.title,group:title});
 }
 /** @type {PublicMenuItem[]} */
 const items=[];
 for(const title of order){
  const links=groups.get(title);
  if(!links.length)continue;
  const primaryHref=title==='La Meute'&&links.some(n=>n.href==='/equipes')?'/equipes':undefined;
  const definitions=sectionOrder[title];
  const sections=[];
  if(definitions){
   for(const [key,label,subtitle,icon] of definitions){
    const children=links.filter(n=>sectionKey(n.href,title)===key);
    if(key==='academy'&&children.some(n=>n.href==='/ahkademie')){
     for(const a of academyLinks)if(!children.some(n=>n.href===a.href))children.push({...a,group:title});
    }
    if(children.length)sections.push({title:label,subtitle,icon,links:children});
   }
   const extra=links.filter(n=>n.href!==primaryHref&&sectionKey(n.href,title)==='extra');
   if(extra.length)sections.push({title:'Autres accès',links:extra});
  }else{
   sections.push({title:'',links});
  }
  const visibleLinks=[...(primaryHref?links.filter(n=>n.href===primaryHref):[]),...sections.flatMap(s=>s.links)];
  items.push({title,subtitle:descriptions[title],primaryHref,links:visibleLinks,sections,group:true});
 }
 if(join)items.push({title:join.title,links:[join],sections:[],group:false});
 return items;
}

/** Liens de pied de page : mêmes groupes, une seule entrée par page, sans vues filtrées. */
export function footerMenu(options={}){
 return siteMenu(options).filter(item=>item.group).map(item=>({
  title:item.title,
  links:item.links.filter(n=>!/[?#]/.test(n.href)).map(n=>n.href==='/taniere'?{...n,title:'La Tanière'}:n)
 }));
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
