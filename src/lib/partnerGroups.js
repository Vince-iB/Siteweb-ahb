// Public classification is explicit; aliases remain only for older database snapshots.
const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const institutions=[
 ['avignon','ville avignon','ville d avignon','mairie avignon','mairie d avignon','commune d avignon','municipalite d avignon'],
 ['vaucluse','departement de vaucluse','departement du vaucluse','departement vaucluse','conseil departemental de vaucluse','conseil departemental du vaucluse','conseil departemental vaucluse','conseil general de vaucluse','conseil general du vaucluse','cd84','cd 84','vaucluse le departement','le departement de vaucluse'],
 ['region sud','region sud paca','region sud provence alpes cote d azur','provence alpes cote d azur','region provence alpes cote d azur','region paca','conseil regional paca','conseil regional provence alpes cote d azur','region sud provence alpes cote azur']
];
export function institutionalRank(name){return institutions.findIndex(names=>names.includes(normalize(name)));}
const alphabetical=(a,b)=>a.name.localeCompare(b.name,'fr',{sensitivity:'base'});
const level={major:0,premium:1,standard:2};
export function categoryOf(p){
 if(p.categoryId&&p.categoryActive!==false)return {id:p.categoryId,label:p.categoryLabel||'Autres partenaires',order:p.categoryOrder??99,ranked:p.categoryId!=='institutionnels'&&p.categoryRanked===true,color:p.categoryColor};
 if(p.categoryId)return {id:'autres',label:'Autres partenaires',order:99,ranked:false};
 if(institutionalRank(p.name)>=0)return {id:'institutionnels',label:'Institutionnels',order:0,ranked:false};
 if(/ligue contre le cancer|croix.rouge|restos du c[œo]eur|secours populaire|secours catholique|unicef/i.test(p.name))return {id:'solidaires',label:'Solidaires',order:10,ranked:false};
 return {id:'commerciaux',label:'Commerciaux',order:20,ranked:false};
}
export function orderedPartners(partners){return [...partners].sort((a,b)=>{const ca=categoryOf(a),cb=categoryOf(b);return ca.order-cb.order||ca.id.localeCompare(cb.id)||((ca.ranked&&cb.ranked)?(level[a.tier]??2)-(level[b.tier]??2):0)||alphabetical(a,b)})}
export function partnerCategories(partners){const categories=new Map();for(const p of partners){const c=categoryOf(p);categories.set(c.id,c)}return [...categories.values()].sort((a,b)=>a.order-b.order||a.label.localeCompare(b.label,'fr'))}
/** @template {{name:string}} T @param {T[]} partners */
export function groupPartners(partners){
 const institutional=partners.filter(p=>categoryOf(p).id==='institutionnels').sort((a,b)=>{const ra=institutionalRank(a.name),rb=institutionalRank(b.name);return (ra<0?99:ra)-(rb<0?99:rb)||alphabetical(a,b)});
 const other=orderedPartners(partners.filter(p=>categoryOf(p).id!=='institutionnels'));
 return {institutional,other};
}
