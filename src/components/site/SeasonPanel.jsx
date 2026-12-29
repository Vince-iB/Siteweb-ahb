'use client';
import {useState,useEffect} from 'react';
import {matchHref,teamOrigin} from '../../lib/navigationContext.js';
import {records,trend,phaseBoundaries} from '../../lib/teamSeason.js';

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
function Plot({games,mode,count,groups=[],origin}){
 const last=games.length-1;
 const [index,select]=useState(last),[smooth,toggle]=useState(false);
 const rank=mode==='rank',diff=mode==='diff',cur=games[index];
 const values=games.flatMap(g=>[g.a,g.b]);
 const max=rank?count:diff?Math.ceil(Math.max(1,...games.map(g=>Math.abs(g.d)))/4)*4:Math.ceil((Math.max(...values)+1)/5)*5;
 const min=rank?1:diff?-max:Math.max(0,Math.floor((Math.min(...values)-1)/5)*5);
 const ticks=Array.from(new Set(Array.from({length:5},(_,i)=>Math.round(min+(max-min)*i/4))));
 const x=i=>last?34+410*i/last:239;
 const y=v=>16+168*(rank?v-min:max-v)/Math.max(1,max-min);
 const boundaries=rank?[]:phaseBoundaries(games,groups);
 const gold='#ffcf47',ice='#67dbff',bar=Math.min(24,286/games.length);
 function line(key,color,avg=false){
  const series=avg?trend(games,key):games.map(g=>g[key]);
  return <polyline fill="none" stroke={color} opacity={smooth&&!avg?0.48:1} strokeWidth={avg?3:2.5} strokeDasharray={avg?'6 4':undefined} strokeLinejoin="round" strokeLinecap="round" points={series.map((v,i)=>v==null?'':x(i)+','+y(v)).join(' ')}/>;
 }
 return <div className="st-plot">
 <div className="st-key">{rank?'Rang estimé par journée':diff?'Écart de buts en faveur d’Avignon':<><span>Marqués</span><span>Encaissés</span>{games.length>=5&&<label><input type="checkbox" checked={smooth} onChange={e=>toggle(e.target.checked)}/> Moyenne sur 5 matchs</label>}</>}</div>
 <svg viewBox="0 0 464 218" width="100%" role="img" aria-label="Évolution au fil des rencontres" onPointerDown={e=>{const r=e.currentTarget.getBoundingClientRect();select(Math.max(0,Math.min(last,Math.round(((e.clientX-r.left)*464/r.width-34)*last/410))))}}>
 {ticks.map(v=><g key={v}><text x="24" y={y(v)+5} textAnchor="end">{v}</text><path d={'M32 '+y(v)+' H454'} stroke={v===0?'#99aecb':'#ffffff26'} strokeDasharray={v===0?'':'3 4'}/></g>)}
 {boundaries.map(b=><g key={b.index}><path d={'M'+((x(b.index-1)+x(b.index))/2)+' 14 V192'} stroke="#ffcf47" strokeDasharray="5 5" opacity=".8"/><title>{b.label}</title></g>)}
 <path d={'M'+x(index)+' 7 V192'} stroke="#ffffff85" strokeDasharray="3 4"/>
 {diff?games.map((g,i)=><rect key={i} x={x(i)-bar/2} y={Math.min(y(g.d),y(0))} width={bar} height={Math.max(3,Math.abs(y(g.d)-y(0)))} rx="2" stroke={i===index?'white':'none'} fill={g.d>0?'#60e4be':g.d<0?'#ff8b89':'#ced7ec'}/>):rank?line('rank',gold):<>{line('a',gold)}{line('b',ice)}{smooth&&<>{line('a',gold,true)}{line('b',ice,true)}</>}</>}
 {games.map((g,i)=><g key={i}>{!diff&&(rank?['rank']:['a','b']).map(k=><circle key={k} cx={x(i)} cy={y(g[k])} r={i===index?6:3} stroke={i===index?'white':'#102548'} strokeWidth="1.5" fill={k==='b'?ice:gold}/>)}{(i%Math.ceil(games.length/8)===0)&&<text x={x(i)} y="211" textAnchor="middle">{rank?'J'+g.j:i+1}</text>}</g>)}
 </svg>
 <input type="range" min="0" max={last} value={index} aria-label="Choisir la rencontre" aria-valuetext={cur.label} onChange={e=>select(Number(e.target.value))}/>
 <div className="st-focus">
 <button aria-label="Rencontre précédente" disabled={!index} onClick={()=>select(index-1)}>‹</button>
 <div aria-live="polite"><small>{rank?'Journée '+cur.j+' · '+cur.rank+(cur.rank===1?'er':'e'):cur.date.split('-').reverse().join('/')+' · Match '+(index+1)+' / '+games.length}</small>{cur.id?<a href={matchHref(cur.link||cur.id,origin)}>{cur.label} ↗</a>:cur.label}</div>
 <button aria-label="Rencontre suivante" disabled={index===last} onClick={()=>select(index+1)}>›</button>
 </div>
 {boundaries.length>0&&<div className="st-phase-markers">{boundaries.map(b=><small key={b.index}>Match {b.index+1} · {b.label}</small>)}</div>}
 {rank&&<p>Meilleur rang · {Math.min(...games.map(g=>g.rank))} / Moins bon · {Math.max(...games.map(g=>g.rank))}. Hors retraits administratifs et départages fédéraux.</p>}
 </div>
}
function Summary({list,origin}){
 const avg=k=>(list.reduce((sum,g)=>sum+g[k],0)/list.length).toFixed(1).replace('.',',');
 const wins=list.filter(g=>g.d>0).length;
 return <div className="st-summary">
 {[[list.length,'Matchs'],[Math.round(100*wins/list.length)+' %','Victoires'],[avg('a'),'Marqués / match'],[avg('b'),'Encaissés / match']].map(([value,label])=><div key={label}><strong>{value}</strong>{label}</div>)}
 <div className="st-form"><b>{list.length>=5?'5 derniers matchs':'Forme récente'}</b><div>{list.slice(-5).map(g=><a key={g.id} href={matchHref(g.link||g.id,origin)} title={g.label} aria-label={g.label} data-result={Math.sign(g.d)}>{g.d>0?'V':g.d<0?'D':'N'}</a>)}</div></div>
 </div>
}
export function SeasonPanel({games,groups,team}){
 const origin=teamOrigin(team,'stats');const [mode,change]=useState('goals'),[selected,pick]=useState('');
 const choices=mode==='rank'?groups.filter(g=>g.ranking):groups;const pool=choices.some(g=>g.id===selected)?selected:(mode==='rank'?choices[0]?.id:'');
 const data=usePool(team,pool,mode==='rank');
 const list=pool?games.filter(g=>g.pool===pool):games;
 return <section className="ah-stat-view">
 <div className="st-head"><h2>Stats de l’équipe</h2>{groups.length>0&&<select aria-label="Compétition et phase" value={pool||''} onChange={e=>pick(e.target.value)}>{mode!=='rank'&&<option value="">Saison complète</option>}{choices.map(g=><option key={g.id} value={g.id}>{g.label}</option>)}</select>}</div>
 {!!list.length&&<Summary list={list} origin={origin}/>}
 <div className="st-grid">
 <div className="st-chart">
 <h3>Évolution de l’équipe</h3>
 <Options items={[[ 'goals','Attaque / Défense'],['diff','Écart de buts'],...(groups.some(g=>g.ranking)?[['rank','Classement']]:[])]} value={mode} change={change}/>
 {mode==='rank'?!data?.history?.length?<Wait value={data}/>:<Plot origin={origin} key={mode+pool} games={data.history} count={data.home.length} mode={mode}/>:list.length?<Plot origin={origin} key={mode+pool} games={list} mode={mode} groups={!pool?groups:[]}/>:<p>Aucun résultat disponible pour cette sélection.</p>}
 </div>
 <aside className="st-records"><h3><i className="fa-solid fa-trophy" aria-hidden="true"/> {pool?'Records de la poule':'Records de la saison'}</h3>
 {records(list).map(item=><div key={item.title}><b>{item.title}</b>{item.links.map(g=><a key={g.id} href={matchHref(g.link||g.id,origin)}><time dateTime={g.date}>{g.date.slice(5).split('-').reverse().join('/')}</time><span>{g.opponent}</span><strong>{g.a} – {g.b}</strong></a>)}</div>)}
 <small>{list.length?'Score d’Avignon en premier. Selon les résultats disponibles, hors forfaits et pénalités.':'Les records apparaîtront dès le premier résultat disponible.'}</small></aside>
 </div></section>
}
export function SplitTable({team,groups,children}){
 const [mode,change]=useState('all'),[pool,pick]=useState(groups[0]?.id);
 const data=usePool(team,pool,mode!=='all');
 if(!groups.length)return children;
 return <><div className="ah-season ah-standing-controls">
 <Options items={[['all','Général'],['home','Domicile'],['away','Extérieur']]} value={mode} change={change}/>
 {mode!=='all'&&<><select aria-label="Poule du classement" value={pool} onChange={e=>pick(e.target.value)}>{groups.map(g=><option key={g.id} value={g.id}>{g.label}</option>)}</select>
 <p>Bilan sportif indicatif · 3 points par victoire, 2 par nul, 1 par défaite. Départage par différence de buts puis attaque. Seul le général fait foi.</p>
 {!data?<Wait value={data}/>:<div className="ah-table-scroll"><table><thead><tr>{['Rang','Équipe','Pts','J','V','N','D','+','−','Diff.'].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{data[mode].map((r,i)=><tr key={r.id} className={r.id===data.own?'is-own':''}>{[i+1,r.name,r.pts,r.j,r.v,r.n,r.d,r.gf,r.ga,r.gf-r.ga].map((n,k)=><td key={k}>{n}</td>)}</tr>)}</tbody></table></div>}</>}
 </div>{mode==='all'&&children}</>
}
const formLabels={V:'Victoire',N:'Match nul',D:'Défaite'};
function FormBadges({values,data}){
 if(data===undefined)return <span className="ah-match-form-status" role="status">Chargement…</span>;
 if(!Array.isArray(values)||!values.length)return <span className="ah-match-form-status">Indisponible</span>;
 return <span className="ah-match-form-badges" role="list" aria-label="Résultats du plus ancien au plus récent">{values.slice(-5).map((value,index)=><span key={index} role="listitem" className="ah-match-form-badge" data-form={value} title={formLabels[value]} aria-label={formLabels[value]}>{value}</span>)}</span>;
}
export function Form({team,pool,names}){
 const data=usePool(team,pool,true);
 return <tr className="ah-match-form-row"><td><FormBadges data={data} values={data?.form?.[names[0]]}/></td><th scope="row">Forme récente<small>5 derniers matchs</small></th><td><FormBadges data={data} values={data?.form?.[names[1]]}/></td></tr>;
}
