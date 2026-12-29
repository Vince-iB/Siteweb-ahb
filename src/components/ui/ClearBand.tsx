import type {ReactNode} from 'react';
import {Container} from './Container';
/** Bande claire pleine largeur : le fond habituel du site, entre deux parties bleu nuit. `dark` : la même bande en bleu foncé, pour les cartes et logos blancs. */
export function ClearBand({id,dark=false,className='',children}:{id?:string;dark?:boolean;className?:string;children:ReactNode}){
 return <section id={id} className={(dark?'ah-night-band ':'ah-clear-band ')+className}><Container>{children}</Container></section>;
}
