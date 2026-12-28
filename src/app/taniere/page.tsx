import type {Metadata} from 'next';
import {Frise} from './frise';
export const metadata:Metadata={title:'La Tanière, notre histoire en photos',description:'La frise du club, année après année. Retrouvez les photos et les souvenirs partagés par la meute, et ajoutez les vôtres.',alternates:{canonical:'/taniere'}};
export default function TanierePage(){return <Frise/>;}
