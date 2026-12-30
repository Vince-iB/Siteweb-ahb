'use client';
import {useRef,useState,type CSSProperties} from 'react';
/* Les quatre loups de la bannière : on les touche, ils sautent et parlent. */
const pack=[{k:'loup',w:207,h:566,name:'le loup',say:'Passe et va !'},{k:'louveteau',w:224,h:371,name:'le louveteau',say:'On joue ?'},{k:'louvette',w:145,h:413,name:'la louvette',say:'Viens avec nous !'},{k:'louve',w:199,h:564,name:'la louve',say:'Aouuuuh !'}];
const colors=['#ffd21f','#ff3d9a','#22e0a1','#fff'];
export function StageWolves(){
 const [talk,setTalk]=useState(1),[jump,setJump]=useState({who:-1,n:0}),timer=useRef<ReturnType<typeof setTimeout>>(undefined);
 function hop(i:number){clearTimeout(timer.current);setTalk(i);setJump(j=>({who:i,n:j.n+1}));timer.current=setTimeout(()=>setJump(j=>({...j,who:-1})),1100);}
 return <div className="ah-fun-pack" role="group" aria-label="Les loups du club">{pack.map((p,i)=><button type="button" key={p.k} className={'ah-fun-wolf is-'+p.k+(jump.who===i?' is-jumping':'')} onClick={()=>hop(i)} aria-label={'Faire sauter '+p.name}>
  {talk===i&&<span key={jump.n} className="ah-fun-bubble">{p.say}</span>}
  <img key={jump.who===i?'j'+jump.n:'s'} src={'/images/stages/fun/'+p.k+'.webp'} width={p.w} height={p.h} alt=""/>
  {jump.who===i&&<span key={'c'+jump.n} className="ah-fun-burst" aria-hidden="true">{Array.from({length:14},(_,n)=><i key={n} style={{'--a':n*26+'deg','--d':90+n%4*28+'px',background:colors[n%4]} as CSSProperties}/>)}</span>}
 </button>)}</div>;
}
