import {richRuns} from './richDescription.js';
import {datesPending} from './stageModel.js';
/* Met en scène les textes libres d'une fiche de stage. Une ligne non reconnue reste toujours affichée telle quelle. */
const plain=(v)=>richRuns(v).map(r=>r.text).join('').normalize('NFC');
const lines=(v)=>plain(v).split('\n').map(l=>l.trim());
const bare=(v)=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const months=['janvier','fevrier','mars','avril','mai','juin','juillet','aout','septembre','octobre','novembre','decembre'];

export function stageTheme(stage){
 const t=bare(stage.title);
 if(/hiver|noel|fevrier/.test(t))return 'winter';
 if(/paques|printemps/.test(t))return 'spring';
 if(/\bete\b|juillet|aout/.test(t))return 'summer';
 const m=Number(String(stage.starts_on||'').slice(5,7));
 return m===12||(m>0&&m<=3)?'winter':m>=6&&m<=9?'summer':'spring';
}
/** « Hand & Fun – Vacances d’hiver » : le nom, puis la période. */
export function splitTitle(title){const p=String(title||'').split(/\s+[–—-]\s+/);return {name:p[0]||'Stage',period:p.slice(1).join(' – ')};}

/** « du lundi 22 au vendredi 26 février 2027 » : les jours de la semaine, ou null. */
export function weekDays(text){
 const m=bare(text).match(/du (?:[a-z]+ )?(\d{1,2})(?:er)?(?: ([a-z]+))? au (?:[a-z]+ )?(\d{1,2})(?:er)? ([a-z]+) (\d{4})/);if(!m)return null;
 const endMonth=months.indexOf(m[4]),startMonth=m[2]?months.indexOf(m[2]):endMonth;if(endMonth<0||startMonth<0)return null;
 const end=Date.UTC(+m[5],endMonth,+m[3]),start=Date.UTC(+m[5]-(startMonth>endMonth?1:0),startMonth,+m[1]),n=Math.round((end-start)/864e5)+1;
 if(n<1||n>7)return null;
 return Array.from({length:n},(_,i)=>{const d=new Date(start+i*864e5);return {letter:'DLMMJVS'[d.getUTCDay()],day:d.getUTCDate()};});
}
export function activityScene(name){const t=bare(name);
 return /\bjo\b|olymp/.test(t)?'games':/patin/.test(t)?'ice':/cinema|film/.test(t)?'cinema':/paint/.test(t)?'paint':/jeu/.test(t)?'quest':'ball';}

export function sleepsBefore(stage,today){
 if(datesPending(stage)||!stage.starts_on)return null;
 const n=Math.round((Date.parse(stage.starts_on)-Date.parse(today))/864e5);return n>0&&n<=120?n:null;
}
export function stageFun(stage){
 const weeks=[],about=[];let day=null;
 for(const l of lines(stage.description)){
  const w=l.match(/^(semaine\s+\d+)\s*:\s*(.+)$/i),d=l.match(/^arriv[ée]e\s+(.+?),\s*d[ée]part\s+(.+?)\.?$/i);
  if(w)weeks.push({label:w[1],text:w[2],days:weekDays(w[2])});else if(d)day={arrival:d[1],departure:d[2]};else about.push(l);
 }
 const activities=[],programme=[];
 for(const l of lines(stage.programme)){const a=l.match(/^[•\-*–]\s*(.+)$/);if(a)activities.push(a[1]);else if(!/^au programme\s*:?$/i.test(l))programme.push(l);}
 let price=null,contact=null;const terms=[];
 for(const l of lines(stage.conditions)){
  const p=l.match(/^(\d+(?:[.,]\d+)?)\s*€\s*(.*?)\.?$/);
  if(p&&!price)price={amount:p[1],unit:p[2]};
  else if(/^renseignements?\s*:/i.test(l)&&!contact){
   const text=l.replace(/^[^:]*:\s*/,''),phone=text.match(/0\d(?:[ .]?\d{2}){4}/)?.[0],email=text.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/)?.[0];
   if(phone||email)contact={text,phone,email,name:text.split(',')[0].trim()};else terms.push(l);
  }else terms.push(l);
 }

 /** @type {string[]} */
 const perks=[];
 /** @type {string[]} */
 const needs=[];let picnic=false,snack=false;
 for(const s of plain(stage.equipment).split(/(?<=\.)\s+|\n/).map(x=>x.trim()).filter(Boolean)){
  if(day&&/^un pique-nique chaque jour\.?$/i.test(s))picnic=true;
  else if(day&&/^(le )?go[ûu]ter (est )?offert\.?$/i.test(s))snack=true;else needs.push(s);
 }
 for(const s of bare(plain(stage.conditions)+'\n'+plain(stage.equipment)).split(/\.\s|\n/)){
  if(!/compris|offert|inclus/.test(s)||/non compris|pas compris/.test(s))continue;
  for(const [re,k] of /** @type {[RegExp,string][]} */([[/patinoire/,'Patinoire comprise'],[/cinema/,'Cinéma compris'],[/sac a dos/,'Sac à dos offert'],[/gouter/,'Goûter offert']]))if(re.test(s)&&!perks.includes(k))perks.push(k);
 }
 // Une phrase déjà dite en entier par les pastilles n'est pas répétée.
 const said=(l)=>perks.length>0&&!bare(l).replace(/\b(les?|la|au?|aux|un|et|est|sont|entrees?|patinoire|cinema|sac|dos|gouter|comprise?s?|offerte?s?|incluse?s?)\b|[\s,.]/g,'');
 const join=(a)=>a.join('\n').replace(/\n{3,}/g,'\n\n').trim();
 return {weeks,day:day&&{...day,picnic,snack},about:weeks.length||day?join(about):null,activities,programme:join(programme),price,contact,terms:join(terms.filter(l=>!l||!said(l))),perks,needs:join(needs)};
}
