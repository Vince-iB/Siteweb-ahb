'use client';
import {useState,useEffect} from 'react';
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
 const [index,select]=useState(games.length-1),[smooth,toggle]=useState(false);
 const rank=mode==='rank',diff=mode==='diff',last=games.length-1;
 const top=rank?count:diff?Math.max(1,...games.map(g=>Math.abs(g.d))):Math.max(5,...games.flatMap(g=>[g.a,g.b]));
 const x=i=>last?40+i*540/last:310;
 const y=v=>rank?18+166*(v-1)/Math.max(1,count-1):diff?101-83*v/top:184-166*v/top;
 const line=(list,color,dash=false)=><polyline fill="none" stroke={color} strokeWidth={dash?3:2.6} strokeDasharray={dash?'6 4':undefined} strokeLinejoin="round" points={list.map((v,i)=>v==null?'':x(i)+','+y(v)).join(' ')}/>;
 const cur=games[Math.min(index,last)],blue='#144897',gold='#b47b04';
 const ticks=rank?[1,Math.ceil(count/2),count]:diff?[top,0,-top]:[top,Math.round(top/2),0];
 return <div>
 <div className="ah-legend">{rank?'Rang sportif estimé · 1er en haut':diff?'Écart de buts · vert en cas de victoire, rouge en cas de défaite':<><b style={{color:blue}}>● Marqués</b> <b style={{color:'#865700'}}>● Encaissés</b>{games.length>=5&&<label><input type="checkbox" checked={smooth} onChange={e=>toggle(e.target.checked)}/> Tendance sur 5 matchs</label>}</>}</div>
 <svg viewBox="0 0 606 216" width="100%" role="img" aria-label="Évolution au fil des rencontres" onPointerDown={e=>{const r=e.currentTarget.getBoundingClientRect();select(Math.max(0,Math.min(last,Math.round(((e.clientX-r.left)*606/r.width-40)*last/540))))}}>
 {ticks.map(v=><g key={v}><text x="30" y={y(v)+5} textAnchor="end" fontSize="15" fill="#435574">{v}</text><path d={'M36 '+y(v)+' H596'} stroke="#d4deed"/></g>)}
 {diff?games.map((g,i)=><rect key={i} x={x(i)-Math.min(11,205/games.length)} y={Math.min(y(g.d),101)} width={Math.min(22,410/games.length)} height={Math.max(2,Math.abs(y(g.d)-101))} rx="2" fill={g.d>0?'#138263':g.d<0?'#c64249':'#8190a8'}/>):rank?line(games.map(g=>g.rank),blue):<>{line(games.map(g=>g.a),blue)}{line(games.map(g=>g.b),gold)}{smooth&&<>{line(trend(games,'a'),blue,true)}{line(trend(games,'b'),gold,true)}</>}</>}
 <path d={'M'+x(index)+' 12 V190'} stroke="#627492" strokeDasharray="3 4"/>
 {games.map((g,i)=><g key={i}>{!diff&&(rank?['rank']:['a','b']).map(k=><circle key={k} cx={x(i)} cy={y(g[k])} r={i===index?6:3.5} stroke="white" fill={k==='b'?gold:blue}/>)}{(i%Math.ceil(games.length/8)===0||i===index)&&<text x={x(i)} y="208" textAnchor="middle" fill="#304869" fontSize="14">{rank?'J'+g.j:i+1}</text>}</g>)}
 </svg>
 <input type="range" min="0" max={last} value={index} aria-label="Choisir la rencontre" onChange={e=>select(Number(e.target.value))}/>
 <div className="ah-selected" aria-live="polite">{rank?'Journée '+cur.j+' · '+cur.rank+(cur.rank===1?'er':'e'):cur.date.split('-').reverse().join('/')} · {cur.id?<a href={'/matchs/'+cur.id}>{cur.label}</a>:cur.label}</div>
 {rank&&<small>Meilleur rang · {Math.min(...games.map(g=>g.rank))} / Moins bon · {Math.max(...games.map(g=>g.rank))}. Calcul par journée, hors retraits administratifs et départages fédéraux.</small>}
 </div>
}
export function SeasonPanel({games,groups,team}){
 const [mode,change]=useState('goals'),[selected,pick]=useState('');
 const pool=selected||(mode==='rank'?groups[0]?.id:'');
 const data=usePool(team,pool,mode==='rank');
 const list=pool?games.filter(g=>g.pool===pool):games;
 if(!games.length)return null;
 return <section className="ah-season">
 <div className="ah-season-head"><h2>Évolution de l’équipe</h2>{groups.length>0&&<select aria-label="Compétition et phase" value={pool||''} onChange={e=>pick(e.target.value)}>{mode!=='rank'&&<option value="">Saison complète</option>}{groups.map(g=><option key={g.id} value={g.id}>{g.label}</option>)}</select>}</div>
 <Options items={[[ 'goals','Attaque / Défense'],['diff','Écart de buts'],...(groups.length?[['rank','Classement']]:[])]} value={mode} change={change}/>
 {mode==='rank'?!data?<Wait value={data}/>:<Plot key={pool} games={data.history} count={data.home.length} mode={mode}/>:list.length?<Plot key={mode+pool} games={list} mode={mode}/>:<p>Aucun score exploitable sur cette phase.</p>}
 <details><summary>Records de la saison</summary><div className="ah-records">{records(games).map(item=><div key={item.title}><b>{item.title}</b>{item.links.map(g=><a key={g.id} href={'/matchs/'+g.id}>{g.date.slice(5).split('-').reverse().join('/')} · {g.opponent} <strong>{g.a} – {g.b}</strong></a>)}</div>)}</div><small>Scores d’Avignon en premier. Rencontres datées avec score et équipe identifiés.</small></details>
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