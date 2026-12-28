import type {Metadata} from 'next';
import {redirect} from 'next/navigation';
import {getTaniere} from '@/lib/taniereData';
import {when} from '@/lib/taniere.js';
import {Frise} from '../../frise';
type Props={params:Promise<{id:string}>};
const find=async(params:Props['params'])=>{const {id}=await params;return (await getTaniere()).photos.find(p=>p.id===id);};
// Le lien partagé montre la photo dans WhatsApp ou Facebook, sans la faire entrer dans les moteurs de recherche.
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const p=await find(params);if(!p)return {title:'La Tanière',robots:{index:false}};
 const title=`${p.title} (${when(p)})`,description='Un souvenir de La Tanière, l’histoire en photos d’Avignon Handball. Et vous, vous y étiez ?',images=[{url:`/taniere/photo/${p.id}/apercu`,width:1200,height:630,alt:p.title}];
 return {title,description,alternates:{canonical:'/taniere'},robots:{index:false,follow:true},openGraph:{type:'article',locale:'fr_FR',siteName:'Avignon Handball',title,description,url:`/taniere/photo/${p.id}`,images},twitter:{card:'summary_large_image',title,description,images}};
}
export default async function PhotoPage({params}:Props){
 const p=await find(params);
 // Photo retirée par le club : le lien mène à la frise.
 if(!p)redirect('/taniere');
 return <Frise first={p.id}/>;
}
