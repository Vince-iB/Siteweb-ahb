import Link from 'next/link';
import type {SiteData} from '@/lib/site';
import {teamHref} from '@/lib/teamLinks';
import {clubStats} from '@/lib/clubStats';
import {Container} from '@/components/ui/Container';
import {IvoryCard} from '@/components/ui/IvoryCard';
import {ClearBand} from '@/components/ui/ClearBand';
const number=(n:number)=>n.toLocaleString('fr-FR'),signed=(n:number)=>(n>0?'+':n<0?'−':'')+number(Math.abs(n)),place=(n:number)=>n===1?'1re':n+'e';
/** Toutes les équipes du club d'un coup d'œil ; le détail reste sur la page de chaque équipe. */
export function ClubStats({data,today}:{data:SiteData;today:string}){
 const {rows,total,season}=clubStats(data,today);
 if(!rows.length)return <Container className="ah-premium-body"><p>Les classements et statistiques sont momentanément indisponibles.</p></Container>;
 const tiles=[['Matchs joués',number(total.played)],['Victoires',number(total.wins)],['Nuls',number(total.draws)],['Défaites',number(total.losses)],['Buts marqués',number(total.goalsFor)],['Taux de victoire',total.played?Math.round(100*total.wins/total.played)+' %':'—']];
 return <><Container className="ah-premium-body"><IvoryCard id="club" title={`Le club en ${season}`}><dl className="ah-club-tiles">{tiles.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></IvoryCard></Container>
 <ClearBand id="equipes"><h2 className="ah-ribbon">Équipe par équipe</h2><div className="ah-club-table" tabIndex={0} role="group" aria-label="Classement et bilan des équipes"><table><thead><tr><th scope="col">Équipe</th><th scope="col">Place</th><th scope="col"><abbr title="Matchs joués">J</abbr></th><th scope="col"><abbr title="Gagnés">G</abbr></th><th scope="col"><abbr title="Nuls">N</abbr></th><th scope="col"><abbr title="Perdus">P</abbr></th><th scope="col">Buts</th><th scope="col"><abbr title="Différence de buts">Diff.</abbr></th></tr></thead>
 <tbody>{rows.map(r=><tr key={r.team.id}><th scope="row"><Link href={teamHref(r.team)+'?onglet=classement'}>{r.team.name}</Link></th><td data-first={r.rank===1||undefined}>{r.rank?<><b>{place(r.rank)}</b> <small>sur {r.outOf}</small></>:'—'}</td><td>{r.played}</td><td>{r.wins}</td><td>{r.draws}</td><td>{r.losses}</td><td>{r.goalsFor} – {r.goalsAgainst}</td><td>{signed(r.goalsFor-r.goalsAgainst)}</td></tr>)}</tbody></table></div>
 <p className="ah-club-note">La place est celle du dernier classement officiel FFHandball de la phase en cours. Les matchs, victoires et buts comptent aussi les coupes. Touchez une équipe pour voir son classement complet.</p></ClearBand></>;
}
