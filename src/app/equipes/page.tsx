import type {Metadata} from 'next';
import Link from 'next/link';
import {getSite,safeImage,isSenior} from '@/lib/site';
import {academyStage} from '@/lib/academyStage';
import {ahKademieStages} from '@/data/ahkademie';
import {Container} from '@/components/ui/Container';
import {TeamDirectory} from '@/components/site/TeamDirectory';
export const metadata:Metadata={title:'Équipes et activités',alternates:{canonical:'/equipes'}};
export default async function TeamsPage({searchParams}:{searchParams:Promise<{vue?:string}>}){
 const [d,q]=await Promise.all([getSite(),searchParams]);const sport=q.vue==='classement';
 const rows=[...d.teams,...(!sport?d.activities:[])].map(t=>{const stage=ahKademieStages.find(s=>s.slug===academyStage(t)||s.slug===t.category);const convention=d.conventions.find(c=>c.team_refs.includes(t.id));return {id:t.id,name:t.name,category:stage?.name||(t.activity?'Activités':/loisir/i.test(t.name+' '+t.category)?'Loisirs':isSenior(t)?'Seniors':t.category||'Autres équipes'),convention:convention?.title||'',activity:!!t.activity,image:t.photo_url?safeImage(t.photo_url,''):'',badge:stage?.icon||safeImage(d.settings.logo,'/images/logo-club.png'),href:t.activity?'/activites/'+encodeURIComponent(t.id):'/equipes/'+encodeURIComponent(t.id)+(sport?'?onglet=classement':'')};});
 return <main id="main-content" className="ah-match-page"><Container className="py-6 sm:py-10 space-y-6"><header className="ah-team-head clip-corner"><p className="ah-identity-kicker">AVIGNON HANDBALL</p><h1>{sport?'Classements & statistiques':'Équipes & activités'}</h1><p className="text-white mt-2">{sport?'Choisissez une équipe pour consulter ses compétitions et ses statistiques.':'Retrouvez votre équipe, ses rencontres et son encadrement.'}</p><div className="flex flex-wrap gap-2 mt-4"><Link className="ah-action" href={sport?'/equipes':'/equipes?vue=classement'}>{sport?'Toutes les équipes et activités':'Classements & stats'}</Link><Link className="ah-action" href="/entrainements">Entraînements</Link></div></header><TeamDirectory rows={rows} sport={sport}/></Container></main>;
}