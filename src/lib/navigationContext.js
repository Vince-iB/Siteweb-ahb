// Explicit, shareable origins. Never navigate to an arbitrary URL supplied in a query.
const teamTabs=new Set(['prochains','resultats','stats','classement','deplacements','infos']);
const validId=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(s);
export function validCalendarDate(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T12:00:00Z');return Number.isFinite(+d)&&d.toISOString().slice(0,10)===s;}
export function teamOrigin(id,tab='fiche'){return '/equipes/'+encodeURIComponent(id)+(teamTabs.has(tab)?'?onglet='+tab:'');}
export function calendarOrigin({team='',mode='calendrier',week='',period='week',from='',until=''}={}){
 const q=new URLSearchParams();if(validId(team))q.set('team',team);q.set('mode',mode==='resultats'?'resultats':'calendrier');
 if(period==='all')q.set('period','all');else if(period==='custom'&&validCalendarDate(from)&&validCalendarDate(until)&&from<=until){q.set('period','custom');q.set('from',from);q.set('until',until);}else if(validCalendarDate(week))q.set('week',week);
 return '/matchs?'+q.toString();
}
export function matchHref(id,origin){return '/matchs/'+encodeURIComponent(id)+(origin?'?retour='+encodeURIComponent(origin):'');}
export function matchReturn(origin,teamId,scored,teamName='',teamPath=teamId){
 const fallback={href:teamOrigin(teamPath,scored?'resultats':'prochains'),label:(scored?'Résultats':'Prochains matchs')+(teamName?' · '+teamName:' de l’équipe')};
 if(typeof origin!=='string'||!origin.startsWith('/')||origin.startsWith('//')||/[\\\r\n]/.test(origin))return fallback;
 try{
  const u=new URL(origin,'https://navigation.invalid');if(u.origin!=='https://navigation.invalid')return fallback;
  if(u.pathname===teamOrigin(teamPath)||u.pathname===teamOrigin(teamId)){
   const t=u.searchParams.get('onglet')||'fiche';if(t!=='fiche'&&!teamTabs.has(t))return fallback;
   const labels={fiche:'Fiche équipe',prochains:'Prochains matchs',resultats:'Résultats',classement:'Classements',stats:'Statistiques',deplacements:'Déplacements',infos:'Infos pratiques'};
   return {href:teamOrigin(teamPath,t),label:labels[t]+(teamName?' · '+teamName:'')};
  }
  if(u.pathname==='/matchs'){
   const team=u.searchParams.get('team')||'';if(team&&team!==teamId)return fallback;
   const mode=u.searchParams.get('mode')==='resultats'?'resultats':'calendrier';
   return {href:calendarOrigin({team,mode,week:u.searchParams.get('week')||'',period:u.searchParams.get('period')||'week',from:u.searchParams.get('from')||'',until:u.searchParams.get('until')||''}),label:(mode==='resultats'?'Résultats':'Calendrier')+(team&&teamName?' · '+teamName:' du club')};
  }
  if(u.pathname==='/'&&u.hash==='#ah-weekend')return {href:'/#ah-weekend',label:'AH’Week-end'};
  if(u.pathname==='/la-horde')return {href:'/la-horde',label:'Sur les traces de la Horde'};
 }catch{}
 return fallback;
}
