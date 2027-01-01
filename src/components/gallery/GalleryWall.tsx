'use client';
import {useState,type CSSProperties} from 'react';
import {Container} from '@/components/ui/Container';
import {PageAnchors} from '@/components/site/PageAnchors';
import {photoSet,wallRows,type Album} from '@/lib/teamAlbums';
import {FullShow} from './FullShow';
import {Icon} from './PhotoStage';
/** Page Galerie : mur de photos en mouvement, puis une pile de tirages par équipe. Tout ouvre le même diaporama. */
export function GalleryWall({families,picked}:{picked?:{url:string;album:number;photo:number}[];families:{id:string;label:string;albums:Album[]}[]}){
 const albums=families.flatMap(f=>f.albums),[at,setAt]=useState<{album:number;photo:number}|null>(null),[still,setStill]=useState(false),rows=wallRows(albums,picked);
 return <><section className={'ah-wall'+(still?' is-still':'')}>
   <div className="ah-wall-plane" aria-hidden="true">{rows.map((row,r)=><div key={r} className="ah-wall-row" style={{'--time':`${row.length*(7+r)}s`} as CSSProperties}>{[...row,...row].map((p,i)=><button type="button" tabIndex={-1} key={i} onClick={()=>setAt({album:p.album,photo:p.photo})}><img src={p.url} srcSet={photoSet(p.url)} sizes="300px" alt=""/></button>)}</div>)}</div>
   <Container className="ah-wall-copy"><h1>La Meute <span>en images</span></h1><button type="button" className="ah-wall-play" onClick={()=>setAt({album:Math.floor(Math.random()*albums.length),photo:0})}><Icon d="M8 5l11 7-11 7z"/> Lancer le diaporama</button></Container>
   <button type="button" className="ah-wall-pause" onClick={()=>setStill(!still)} aria-label={still?'Remettre le mur en mouvement':'Arrêter le mouvement du mur'}><Icon d={still?'M8 5l11 7-11 7z':'M9 5v14M15 5v14'}/></button>
  </section>
  <PageAnchors anchors={families.map(f=>({id:f.id,label:f.label}))}/>
  <Container className="ah-premium-body ah-premium-stack">{families.map(f=><section key={f.id} id={f.id} className="ah-albums"><h2>{f.label}</h2><div className="ah-albums-grid">{f.albums.map(a=><button type="button" key={a.id} className="ah-pile" onClick={()=>setAt({album:albums.indexOf(a),photo:0})} aria-label={`Album ${a.name}, ${a.photos.length} photo${a.photos.length>1?'s':''}`}>
   <span className="ah-pile-photos">{a.photos.slice(0,3).map((p,i)=><span key={p.url} data-place={i}><img src={p.url} srcSet={photoSet(p.url)} sizes="(max-width:700px) 45vw, 300px" alt="" loading="lazy"/></span>).reverse()}</span>
   <b>{a.name}</b><small>{a.photos.length} photo{a.photos.length>1?'s':''}</small></button>)}</div></section>)}</Container>
  {at&&<FullShow albums={albums} at={at.album} start={at.photo} onClose={()=>setAt(null)}/>}</>;
}
