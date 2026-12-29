import type {ReactNode} from 'react';
/** Cadre ivoire et or de l'accueil (AH'Week-end). `title` : titre sur ruban bleu nuit. */
export function IvoryCard({id,title,className='',children}:{id?:string;title?:ReactNode;className?:string;children:ReactNode}){
 return <section id={id} className={'ah-ivory '+className}>{title&&<h2 className="ah-ribbon">{title}</h2>}{children}</section>;
}
