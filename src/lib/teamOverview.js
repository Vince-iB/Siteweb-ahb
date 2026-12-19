// Use explicit own side, never infer from a name shared by two teams.
export function teamSummary(matches){const out={played:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,unknown:0};const seen=new Set();for(const m of matches){if(m.home_score==null||m.away_score==null||!Number.isFinite(Number(m.home_score))||!Number.isFinite(Number(m.away_score))||seen.has(m.id))continue;seen.add(m.id);if(!['home','away'].includes(m.team_side)){out.unknown++;continue;}const h=Number(m.home_score),a=Number(m.away_score),own=m.team_side==='home'?h:a,other=m.team_side==='home'?a:h;out.played++;out.goalsFor+=own;out.goalsAgainst+=other;if(own>other)out.wins++;else if(own<other)out.losses++;else out.draws++;}return out;}
export const teamTab=value=>['prochains','resultats','classement','stats','deplacements','infos'].includes(value)?value:'fiche';

// Honor absolute public display ranks; only truly unranked legacy data uses role priority.
const coachPriority=role=>role==='Coach principal'?0:role==='Coach adjoint'?1:2;
export const orderedTeamCoaches=(coaches,teamId)=>coaches.filter(c=>c.team_id===teamId).sort((a,b)=>Number.isFinite(a.display_order)&&Number.isFinite(b.display_order)?a.display_order-b.display_order:Number.isFinite(a.display_order)?-1:Number.isFinite(b.display_order)?1:coachPriority(a.role)-coachPriority(b.role));
