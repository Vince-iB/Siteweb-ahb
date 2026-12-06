export const defaultOrgCategories=[{id:'bureau',title:'Bureau directeur'},{id:'ca',title:'Conseil d’administration'},{id:'coaches',title:'Coachs'},{id:'benevoles',title:'Bénévoles'}];
export const canonicalOrgSection=id=>['coach1','coach2'].includes(id)?'coaches':id;
const validId=id=>typeof id==='string'&&/^(bureau|ca|coaches|benevoles|custom-[a-z0-9-]{1,60})$/.test(id);
export function organisationCategories(settings={},people=[],oldOrder=[]){
 const configured=Array.isArray(settings?.orgCategories);
 const raw=configured?settings.orgCategories:defaultOrgCategories;
 const list=[];const seen=new Set();
 for(const c of raw){const id=canonicalOrgSection(c?.id);if(!validId(id)||seen.has(id)||typeof c.title!=='string'||!c.title.trim())continue;list.push({id,title:c.title.trim().slice(0,100)});seen.add(id);}
 // The save RPC requires all four base categories. Recover them even when old or malformed settings omit them.
 for(const c of defaultOrgCategories)if(!seen.has(c.id)){list.push({...c});seen.add(c.id);}
 if(!configured){const order=(Array.isArray(oldOrder)?oldOrder:[]).map(canonicalOrgSection);const rank=id=>order.includes(id)?order.indexOf(id):999;list.sort((a,b)=>rank(a.id)-rank(b.id));}
 for(const p of (people||[])){const id=canonicalOrgSection(p.section);if(validId(id)&&!seen.has(id)){list.push({id,title:id.slice(7).replaceAll('-',' ')});seen.add(id);}}
 return list;
}
