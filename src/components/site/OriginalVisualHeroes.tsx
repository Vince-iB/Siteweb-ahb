"use client";
import {PageBanner} from './PageBanner';
import {ahKademieStages as stageDesign} from '@/data/ahkademie';

export function ProjetClubVisualHero(){return <PageBanner eyebrow="La Force d’un Clan" title={<>Le projet <span>club</span></>} plainTitle={/^le projet club$/i} image="/images/slider4.jpg"
 intro="Du cœur du Vaucluse aux parquets de France — l’histoire d’un club qui grandit sans jamais oublier ses valeurs."
 anchors={[{id:'histoire',label:'Histoire',block:'native-1'},{id:'projet-technique',label:'Projet technique',block:'native-1'},{id:'staff',label:'Le staff',block:'native-2'},{id:'installations',label:'Installations',block:'native-3'}]}/>;}

export function AhkademieVisualHero(){return <PageBanner eyebrow="Saison 2026 / 2027" title={<>L’AH’<span>KADÉMIE</span></>} plainTitle={/^ah.kad[eé]mie$/i} image="/images/slider6.jpg"
 intro="L’AH’KADÉMIE accompagne les enfants et les adolescents au fil de leur découverte du handball, du BabyHand aux U18. Les ententes permettent à nos équipes engagées au niveau national de réunir les talents des clubs partenaires."
 anchors={stageDesign.map(stage=>({id:stage.slug,label:stage.name,block:'native-1'}))}/>;}

export function SeniorsVisualHero({count}:{count:number}){return <PageBanner eyebrow={`${count} équipe${count!==1?'s':''}, un seul état d’esprit`} title={<>Les <span>seniors</span></>} plainTitle={/^les s[eé]niors$/i} image="/images/slider5.jpg"
 intro="Nos équipes seniors représentent le club en championnat, de la Départementale à la Nationale 3. Les groupes loisirs mixtes retrouvent le plaisir du jeu et participent à des rencontres."/>;}

export function ActualitesVisualHero(){return <PageBanner eyebrow="Le club en action" title="Actualités" image="/images/slider3.jpg"
 intro="Vie du club, équipes, événements : tout ce qui se passe à l’Avignon Handball, saison après saison."/>;}

export function PartenairesVisualHero(){return <PageBanner eyebrow="Ils nous soutiennent" title="Nos partenaires" image="/images/slider2.jpg"
 intro="Merci aux collectivités, entreprises et commerçants qui accompagnent Avignon Handball. Découvrez leurs activités, leurs coordonnées et les avantages réservés aux licenciés lorsqu’ils en proposent."
 anchors={[{id:'nos-partenaires',label:'Nos partenaires',block:'native-1'},{id:'devenir-partenaire',label:'Devenir partenaire',block:'native-2'}]}/>;}

export function ContactVisualHero(){return <PageBanner eyebrow="Écrivez-nous" title={<>Nous <span>contacter</span></>} plainTitle={/^contact$/i} image="/images/slider7.jpg"
 intro="Une question sur les inscriptions, les matchs, les entraînements, le bénévolat ou les partenariats ? Choisissez le motif de votre demande, nous la transmettrons à la personne concernée."/>;}
