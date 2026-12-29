import {activityHref,teamHref} from '@/lib/teamLinks';
import type {Metadata} from 'next';
import Link from 'next/link';
import {getSite,safeImage,isSenior} from '@/lib/site';
import {academyStage} from '@/lib/academyStage';
import {ahKademieStages} from '@/data/ahkademie';
import {Container} from '@/components/ui/Container';
import {PageBanner} from '@/components/site/PageBanner';
import {TeamDirectory} from '@/components/site/TeamDirectory';
export const metadata:Metadata={title:'Équipes et activités',alternates:{canonical:'/equipes'}};
export default async function TeamsPage({searchParams}:{searchParams:Promise<{vue?:string}>}){
 const [d,q]=await Promise.all([getSite('directory'),searchParams]);const sport=q.vue==='classement';
 const rows=[...d.teams,...(!sport?d.activities:[])].map(t=>{
  const label=[t.name,t.category,t.group].filter(Boolean).join(' ');
  const stage=ahKademieStages.find(s=>s.slug===academyStage(t)||s.slug===t.category);
  const beach=/beach/i.test(label),loisir=/loisir/i.test(label),baby=/baby/i.test(t.name);
  const group=beach?'Les autres activités':loisir?'Seniors':baby?'Les Louveteaux':stage?.name||(isSenior(t)?'Seniors':t.activity?'Les autres activités':'Autres équipes');
  const convention=d.conventions.find(c=>c.team_refs.includes(t.id));
  const badge=beach?'/images/logo-cat-beachhand.png':loisir?'/images/logo-cat-loisirs.png':stage?.icon||'/images/logo-cat-seniors.png';
  return {id:t.id,name:t.name,category:group,convention:convention?.title||'',activity:!!t.activity,image:t.photo_url?safeImage(t.photo_url,''):'',badge,href:beach?'/beach-hand':loisir&&t.activity?'/loisirs':t.activity?activityHref(t):teamHref(t)+(sport?'?onglet=classement':'')};
 });
 if(!sport){
  if(!rows.some(t=>t.href==='/loisirs'))rows.push({id:'loisirs',name:'Loisirs',category:'Seniors',convention:'',activity:true,image:'',badge:'/images/logo-cat-loisirs.png',href:'/loisirs'});
  if(!rows.some(t=>/baby/i.test(t.name)))rows.push({id:'louveteaux',name:'Babyhand',category:'Les Louveteaux',convention:'',activity:true,image:'',badge:'/images/logo-louvetaux.png',href:'/ahkademie#louveteaux'});
  if(!rows.some(t=>t.href==='/beach-hand'))rows.push({id:'beach',name:'Beach Handball',category:'Les autres activités',convention:'',activity:true,image:'',badge:'/images/logo-cat-beachhand.png',href:'/beach-hand'});
 }
 const has=(...names:string[])=>rows.some(r=>names.includes(r.category));
 const anchors=[...(has('Seniors')?[{id:'seniors',label:'Seniors'}]:[]),...(has('Les Chasseurs','Les Éclaireurs','Les Louveteaux')?[{id:'ahkademie',label:'AH’KADÉMIE'}]:[]),...(has('Les autres activités')?[{id:'autrement',label:'Le handball autrement'}]:[])];
 return <main id="main-content" className="ah-match-page ah-directory-page ah-premium"><PageBanner title={sport?'Classements & statistiques':'Équipes & activités'} intro={sport?undefined:'Du BabyHand aux seniors, trouvez votre équipe.'} image="/images/slider3.jpg" anchors={anchors} aside={<div className="ah-page-actions"><Link className="ah-action" href={sport?'/equipes':'/equipes?vue=classement'}>{sport?'Toutes les équipes':'Classements & stats'}</Link><Link className="ah-action ah-action-outline" href="/entrainements">Entraînements</Link></div>}/><Container className="ah-premium-body space-y-5"><TeamDirectory rows={rows} sport={sport}/></Container></main>;
}
