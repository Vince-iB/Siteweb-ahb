// Public grouping by institutional identity, never by contribution or visibility tier.
const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const institutions=[
 ['avignon','ville avignon','ville d avignon','mairie avignon','mairie d avignon','commune d avignon','municipalite d avignon'],
 ['vaucluse','departement de vaucluse','departement du vaucluse','departement vaucluse','conseil departemental de vaucluse','conseil departemental du vaucluse','conseil departemental vaucluse','conseil general de vaucluse','conseil general du vaucluse','cd84','cd 84','vaucluse le departement','le departement de vaucluse'],
 ['region sud','region sud paca','region sud provence alpes cote d azur','provence alpes cote d azur','region provence alpes cote d azur','region paca','conseil regional paca','conseil regional provence alpes cote d azur','region sud provence alpes cote azur']
];
export function institutionalRank(name){return institutions.findIndex(names=>names.includes(normalize(name)));}
/** @template {{name:string}} T @param {T[]} partners */
export function groupPartners(partners){
 const institutional=partners.filter(p=>institutionalRank(p.name)>=0).sort((a,b)=>institutionalRank(a.name)-institutionalRank(b.name)||a.name.localeCompare(b.name,'fr'));
 const other=partners.filter(p=>institutionalRank(p.name)<0).sort((a,b)=>a.name.localeCompare(b.name,'fr',{sensitivity:'base'}));
 return {institutional,other};
}
