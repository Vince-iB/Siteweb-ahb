// Display-only fallback for unplayed fixtures. A verified identity requires both
// identical official display name and crest from a fixture of the SAME team.
const fingerprint=(name,logo)=>name&&logo?JSON.stringify([String(name).trim().toUpperCase(),logo]):'';
export function cardSide(match,teamMatches=[]){
 if(match.team_side==='home'||match.team_side==='away')return match.team_side;
 if(match.home_score!=null||match.away_score!=null)return 'unknown';
 const known=new Set(teamMatches.filter(m=>m.team_id===match.team_id&&(m.team_side==='home'||m.team_side==='away')).map(m=>m.team_side==='home'?fingerprint(m.home_name,m.home_logo):fingerprint(m.away_name,m.away_logo)).filter(Boolean));
 if(!known.size)return 'unknown';
 const h=known.has(fingerprint(match.home_name,match.home_logo)),a=known.has(fingerprint(match.away_name,match.away_logo));
 return h&&!a?'home':a&&!h?'away':'unknown';
}
