import type {ReactNode} from 'react';
import {Container} from './Container';
/** Bande claire pleine largeur : le fond habituel du site, entre deux parties bleu nuit. */
export function ClearBand({id,className='',children}:{id?:string;className?:string;children:ReactNode}){
 return <section id={id} className={'ah-clear-band '+className}><Container>{children}</Container></section>;
}
