// ESSAI, à ne pas fusionner : simule la réponse de la base après la migration V0.53.0.
const LOGO='https://zyteqenfbugnjhtoegkc.supabase.co/storage/v1/object/public/club-logos/';
const MAZAN={club_name:'MAZAN VENTOUX COMTAT HB',club_logo:LOGO+'99365665-d71d-4d3a-9f07-c5e438ba49c9/1790838397161.png'};
const SORGUES='4cb8c626-5a11-4540-bf2b-e1bb815200dd',CARPENTRAS={club_name:'HANDBALL CLUB CARPENTRAS',club_logo:LOGO+'c9f51907-cb44-4fa0-969d-7565a7f2452b/1789310492518.png'};
const CAVAILLON={club_name:'HANDBALL CLUB CAVAILLONNAIS',club_logo:LOGO+'2a7985bd-9ca0-4998-b694-faabbe2980de/1796196768151.png'};
const U17='d627e85b-cdbb-4d81-bdb0-3e49e25156f5',U18='f689620e-36c9-48f8-ae37-c6637bfa7031';
export function ententesEssai(data){
 const sorgues=data.conventions.flatMap(c=>c.clubs).find(c=>/sorguais/i.test(c.name));
 const clubs={'c6c88f13-494a-424e-937e-1e03babdd68b':{club_name:sorgues?.name||'OLYMPIQUE CLUB SORGUAIS',club_logo:sorgues?.logo_url||LOGO+SORGUES},'3c5729b6-9e81-4853-a2d4-27a20e221e27':MAZAN,'d84e4a45-c4e2-4cba-9c3e-23e83afa7b5c':MAZAN};
 const guests=[],people=[];
 for(const p of data.people){
  const club=clubs[p.staff_id];if(!club){people.push(p);continue;}
  guests.push({...p,...club,id:p.staff_id+'-club',section:'ententes',team_refs:[U17]});
  const own=(p.team_refs||[]).filter(t=>t!==U17);if(own.length)people.push({...p,team_refs:own});
 }
 for(const c of data.coaches)if(c.team_id===U18&&!data.people.some(p=>p.name===c.name))guests.push({id:'essai-'+c.display_order,name:c.name,role:'',avatar_id:c.avatar_id,photo_url:c.photo_url,section:'ententes',team_refs:[U18],rank:c.display_order,...(c.display_order>3?CAVAILLON:CARPENTRAS)});
 return {...data,people:[...people,...guests.sort((a,b)=>(a.rank||0)-(b.rank||0)||(b.club_name===(sorgues?.name||'OLYMPIQUE CLUB SORGUAIS'))-(a.club_name===(sorgues?.name||'OLYMPIQUE CLUB SORGUAIS'))||a.name.localeCompare(b.name,'fr'))],coach_count:data.coach_count==null?data.coach_count:data.coach_count-4};
}
