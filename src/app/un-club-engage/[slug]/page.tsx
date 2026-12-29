import {IvoryCard} from '@/components/ui/IvoryCard';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import {getStageContent} from '@/lib/stageContent';
import {safeImage,dateLabel} from '@/lib/site';
import {Container} from '@/components/ui/Container';
import {PublicCoaches,DetailSection,DetailGallery,EngagementCounters} from '@/components/site/StageContent';
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const a=(await getStageContent()).engagements.find(x=>x.slug===slug);return {title:a?.title||'Un club engagé',description:a?.description?.slice(0,160)};}
export default async function EngagementDetail({params}:Props){const {slug}=await params;const d=await getStageContent();if(!d.available)return <main id="main-content" className="ah-premium"><Container className="py-16">Les actions sont temporairement indisponibles.</Container></main>;const a=d.engagements.find(x=>x.slug===slug);if(!a)notFound();return <main id="main-content" className="ah-premium"><div className="ah-stage-detail-hero"><Container className="py-6 sm:py-8"><Link href="/un-club-engage" className="ah-stage-secondary">Toutes les actions</Link><div className="ah-stage-detail-grid"><div><p className="ah-stage-eyebrow">{a.category||'UN CLUB ENGAGÉ'}</p><h1>{a.title}</h1><p>{[a.establishment,a.location,a.action_date&&dateLabel(a.action_date)].filter(Boolean).join(' · ')}</p></div>{a.cover_url&&<img src={safeImage(a.cover_url)} alt=""/>}</div></Container></div><Container className="ah-premium-body"><IvoryCard className="ah-stage-sections"><EngagementCounters actions={[a]}/><DetailSection title="Présentation" text={a.description}/><DetailSection title="Objectifs pédagogiques" text={a.objectives}/><PublicCoaches coaches={a.coaches}/><DetailSection title="Bilan" text={a.report}/><DetailGallery gallery={a.gallery} label="Galerie de l’action"/></IvoryCard></Container></main>;}
