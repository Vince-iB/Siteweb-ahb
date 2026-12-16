'use client';
import {useState,useEffect} from 'react';
import {Crest} from './Crest';
import {records,trend} from '../../lib/teamSeason.js';

function usePool(team,pool,enabled){
 const [state,set]=useState(null);
 const url='/api/poule/'+encodeURIComponent(team)+'/'+encodeURIComponent(pool);
 useEffect(()=>{
  if(!enabled||!pool||state?.url===url)return;
  let live=true;
  fetch(url).then(r=>r.ok?r.json():null).catch(()=>null).then(data=>{if(live)set({url,data})});
  return ()=>{live=false};
 },[enabled,pool,url,state]);
 return state?.url===url?state.data:undefined;
}
function Wait({value}){
 return <p role="status">{value===undefined?'Vérification des journées de la poule…':'Bilan indisponible pour cette poule. Les résultats complets n’ont pas pu être vérifiés.'}</p>;
}
function Options({items,value,change}){
 return <div className="ah-options">{items.map(([v,label])=><button type="button" key={v} aria-pressed={v===value} onClick={()=>change(v)}>{label}</button>)}</div>
}
function Plot({games,mode,count}){
 const last=games.length-1;
 const [hover,setHover]=useState(false);
 const [index,select]=useState(last),[smooth,toggle]=useState(false);
 const rank=mode==='rank',diff=mode==='diff',cur=games[index];
 const values=games.flatMap(g=>[g.a,g.b]);
 const max=rank?count:diff?Math.ceil(Math.max(1,...games.map(g=>Math.abs(g.d)))/4)*4:Math.ceil((Math.max(...values)+1)/5)*5;
 const min=rank?1:diff?-max:Math.max(0,Math.floor((Math.min(...values)-1)/5)*5);
 const step=rank?Math.max(1,Math.ceil((max-min)/4)):diff?max/2:Math.ceil((max-min)/25)*5;
 const ticks=Array.from({length:1+Math.floor((max-min)/step)},(_,i)=>min+i*step);
 if(ticks.at(-1)!==max)ticks.push(max);
 const choose=e=>{
  const r=e.currentTarget.getBoundingClientRect();
  select(Math.max(0,Math.min(last,Math.round(((e.clientX-r.left)*464/r.width-34)*last/410))));
  setHover(true);
 };
 const rankText=rank?cur.rank+(cur.rank===1?'er':'e')+(cur.official?' · FFHandball':' · estimé'):'';
 const result=rank?rankText:diff?(cur.d>0?'+':'')+cur.d:cur.a+' – '+cur.b;
 const average=smooth?['a','b'].map(k=>trend(games,k)[index]?.toFixed(1).replace('.',',')).join(' / '):'';
 const x=i=>last?34+410*i/last:239;
 const y=v=>16+168*(rank?v-min:max-v)/Math.max(1,max-min);
 const gold='#ffcf47',ice='#67dbff',bar=Math.min(24,286/games.length);
 function line(key,color,avg=false){
  const series=avg?trend(games,key):games.map(g=>g[key]);
  return <polyline fill="none" stroke={color} opacity={smooth&&!avg?0.48:1} strokeWidth={avg?3:2.5} strokeDasharray={avg?'6 4':undefined} strokeLinejoin="round" strokeLinecap="round" points={series.map((v,i)=>v==null?'':x(i)+','+y(v)).join(' ')}/>;
 }
 return <div className="st-plot">
 <div className="st-key">{rank?(games[last].official?'Dernier rang officiel · historique estimé':'Rangs estimés par journée'):diff?'Écart de buts en faveur d’Avignon':<><span>Marqués</span><span>Encaissés</span>{games.length>=5&&<label><input type="checkbox" checked={smooth} onChange={e=>toggle(e.target.checked)}/> Moyenne sur 5 matchs</label>}</>}</div>
 <div className="st-canvas">
 {hover&&<div className="st-tip" style={{left:Math.min(79,Math.max(21,x(index)/4.64))+'%'}}>{rank?'J'+cur.j:cur.opponent} · {result}</div>}
 <svg viewBox="0 0 464 218" width="100%" role="img" aria-label="Évolution au fil des rencontres" onPointerDown={choose} onPointerMove={e=>{if(e.pointerType==='mouse'||e.buttons)choose(e)}} onPointerLeave={()=>setHover(false)} onPointerUp={e=>{if(e.pointerType!=='mouse')setHover(false)}} onPointerCancel={()=>setHover(false)}>
 <defs>{[['a',gold],['b',ice]].map(([key,color])=><linearGradient key={key} id={'area-'+key} x1="0" x2="0" y1="0" y2="1"><stop stopColor={color} stopOpacity=".33"/><stop offset="1" stopColor={color} stopOpacity="0"/></linearGradient>)}</defs>
 {!diff&&(rank?['rank']:['a','b']).map(k=><polygon key={k} points={x(0)+',184 '+games.map((g,i)=>x(i)+','+y(g[k])).join(' ')+' '+x(last)+',184'} fill={k==='b'?'url(#area-b)':'url(#area-a)'}/>)}
 {ticks.map(v=><g key={v}><text x="24" y={y(v)+5} textAnchor="end">{v}</text><path d={'M32 '+y(v)+' H454'} stroke={v===0?'#99aecb':'#ffffff26'} strokeDasharray={v===0?'':'3 4'}/></g>)}
 <path d={'M'+x(index)+' 7 V192'} stroke="#ffffff85" strokeDasharray="3 4"/>
 {diff?games.map((g,i)=><rect key={i} x={x(i)-bar/2} y={Math.min(y(g.d),y(0))} width={bar} height={Math.max(3,Math.abs(y(g.d)-y(0)))} rx="2" stroke={i===index?'white':'none'} fill={g.d>0?'#60e4be':g.d<0?'#ff8b89':'#ced7ec'}/>):rank?line('rank',gold):<>{line('a',gold)}{line('b',ice)}{smooth&&<>{line('a',gold,true)}{line('b',ice,true)}</>}</>}
 {games.map((g,i)=><g key={i}>{!diff&&(rank?['rank']:['a','b']).map(k=><circle key={k} cx={x(i)} cy={y(g[k])} r={i===index?6:3.6} stroke={i===index?'white':'#102548'} strokeWidth="1.5" fill={k==='b'?ice:gold}/>)}{(i===last||(last-i>=Math.ceil(games.length/8)&&i%Math.ceil(games.length/8)===0))&&<text x={x(i)} y="211" textAnchor="middle">{rank?'J'+g.j:i+1}</text>}</g>)}
 </svg>
 </div>
 {smooth&&<div className="st-average">{index>=4?'Moyenne sur 5 matchs · '+average:'Moyenne disponible dès le 5e match'}</div>}
 <div className="st-focus">
 <button aria-label="Rencontre précédente" disabled={!index} onClick={()=>select(index-1)}>‹</button>
 <div aria-live="polite"><small>{rank?'Journée '+cur.j+' · '+rankText:cur.date.split('-').reverse().join('/')+' · Match '+(index+1)+' / '+games.length}</small>{cur.id?<a href={'/matchs/'+cur.id}>Avignon {cur.a} – {cur.b} <span>{cur.opponent}</span> <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"/></a>:cur.label}</div>
 <button aria-label="Rencontre suivante" disabled={index===last} onClick={()=>select(index+1)}>›</button>
 </div>
 {rank&&<p>Les journées reconstituées excluent les ajustements de points et les départages fédéraux. {games[last].official&&<a href="?onglet=classement">Classement officiel</a>}</p>}
 </div>
}
function Summary({list}){
 const avg=k=>(list.reduce((sum,g)=>sum+g[k],0)/list.length).toFixed(1).replace('.',',');
 const wins=list.filter(g=>g.d>0).length;
 const shield=list.find(g=>/^https:\/\//.test(g.clubLogo))?.clubLogo;
 return <div className="st-summary">
 {shield&&<img alt="" className="st-watermark" src={shield}/>}
 {[[list.length,'Matchs joués','calendar-days'],[Math.round(100*wins/list.length)+' %','Victoires','trophy'],[avg('a'),'Marqués / match','bullseye'],[avg('b'),'Encaissés / match','shield-halved']].map(([value,label,icon])=><div key={label}><i aria-hidden="true" className={'fa-solid fa-'+icon}/><strong>{value}</strong><span>{label}</span></div>)}
 </div>
}
function Game({game:g,form=false}){
 const outcome=g.d>0?'Victoire':g.d<0?'Défaite':'Nul';
 return <a className="st-game" href={'/matchs/'+g.id} data-result={Math.sign(g.d)} aria-label={outcome+' · '+g.label+' · '+g.date}>
 <Crest url={g.logo} name={g.opponent}/>
 <span><b>{g.opponent}</b><time dateTime={g.date}>{g.date.split('-').reverse().join('/')}</time></span>
 <strong>{g.a} – {g.b}</strong>{form&&<em>{outcome[0]}</em>}
 </a>
}
function Recent({list}){
 return <aside className="st-recent"><h3>Forme récente</h3>
 <small>Avignon en premier · Du plus récent au plus ancien</small>
 {list.slice(-5).reverse().map(g=><Game key={g.id} game={g} form/>)}
 <small>V victoire · N nul · D défaite</small></aside>
}
export function SeasonPanel({games,groups,team}){
 const [mode,change]=useState('goals'),[selected,pick]=useState('');
 const pool=selected||(mode==='rank'?groups[0]?.id:'');
 const data=usePool(team,pool,mode==='rank');
 const list=pool?games.filter(g=>g.pool===pool):games;
 return <section className="ah-stat-view">
 <div className="st-head"><h2>Stats de l’équipe</h2>{groups.length>0&&<select aria-label="Compétition et phase" value={pool||''} onChange={e=>pick(e.target.value)}>{mode!=='rank'&&<option value="">Saison complète</option>}{groups.map(g=><option key={g.id} value={g.id}>{g.label}</option>)}</select>}</div>
 {!!list.length&&<Summary list={list}/>}
 <div className="st-grid">
 <div className="st-chart">
 <h3>Évolution de l’équipe</h3>
 <Options items={[[ 'goals','Attaque / Défense'],['diff','Écart de buts'],...(groups.length?[['rank','Classement']]:[])]} value={mode} change={change}/>
 {mode==='rank'?!data?.history?.length?<Wait value={data}/>:<Plot key={mode+pool} games={data.history} count={data.home.length} mode={mode}/>:list.length?<Plot key={mode+pool} games={list} mode={mode}/>:<p>Aucun résultat disponible pour cette sélection.</p>}
 </div>
 {!!list.length&&<Recent list={list}/>}
 </div>
 {!!list.length&&<section className="st-records"><h3>{pool?'Records de la poule':'Records de la saison'}</h3>
 <small>Score d’Avignon en premier. Hors forfaits et pénalités.</small>
 <div>{records(list).map(item=><article key={item.title}><h4><i className="fa-solid fa-trophy" aria-hidden="true"/>{item.title}</h4>
 {item.links.map(g=><Game key={g.id} game={g}/>)}</article>)}</div></section>}
 </section>
}
export function SplitTable({team,groups,children}){
 const [mode,change]=useState('all'),[pool,pick]=useState(groups[0]?.id);
 const data=usePool(team,pool,mode!=='all');
 if(!groups.length)return children;
 return <><div className="ah-season">
 <Options items={[['all','Général'],['home','Domicile'],['away','Extérieur']]} value={mode} change={change}/>
 {mode!=='all'&&<><select aria-label="Poule du classement" value={pool} onChange={e=>pick(e.target.value)}>{groups.map(g=><option key={g.id} value={g.id}>{g.label}</option>)}</select>
 <p>Bilan sportif indicatif · 3 points par victoire, 2 par nul, 1 par défaite. Départage par différence de buts puis attaque. Seul le général fait foi.</p>
 {!data?<Wait value={data}/>:<div className="ah-table-scroll"><table><thead><tr>{['Rang','Équipe','Pts','J','V','N','D','+','−','Diff.'].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{data[mode].map((r,i)=><tr key={r.id} className={r.id===data.own?'is-own':''}>{[i+1,r.name,r.pts,r.j,r.v,r.n,r.d,r.gf,r.ga,r.gf-r.ga].map((n,k)=><td key={k}>{n}</td>)}</tr>)}</tbody></table></div>}</>}
 </div>{mode==='all'&&children}</>
}
export function Form({team,pool,names}){
 const [open,set]=useState(false),data=usePool(team,pool,open);
 return <details onToggle={e=>set(e.currentTarget.open)}><summary>Forme récente des deux équipes</summary>{open&&(!data?<Wait value={data}/>:names.map(n=><p key={n}>{n} · {data.form[n]?.join(' · ')||'Indisponible'}</p>))}<small>Cinq derniers matchs, du plus ancien au plus récent. V victoire, N nul, D défaite.</small></details>
}