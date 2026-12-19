// Recognised inline tags only. Never interpret arbitrary HTML, CSS or URLs.
export const richFonts={
  inter:'var(--font-sans, Inter),Arial,sans-serif', impact:'Impact, "Arial Narrow", sans-serif',
  barlow:'var(--font-subtitle, "Barlow Condensed"),"Arial Narrow",sans-serif', bebas:'var(--font-display, "Bebas Neue"),Impact,sans-serif',
  arial:'Arial,sans-serif', georgia:'Georgia,serif', narrow:'"Arial Narrow",Arial,sans-serif'
};
// Public font assets already managed by the Régie; only a safe object filename is stored.
const fontBase='https://zyteqenfbugnjhtoegkc.supabase.co/storage/v1/object/public/project-fonts/';
const filePattern='[0-9]{10,16}-[a-z0-9-]{0,160}\\.(?:ttf|otf|woff2?)';
const validFile=new RegExp('^'+filePattern+'$','i');
const options='b|i|u|c:#[0-9a-fA-F]{6}|f:(?:'+Object.keys(richFonts).join('|')+')|s:(?:1[0-9]|[23][0-9]|4[0-8])|p:'+filePattern;
const tags=()=>new RegExp('\\[ah:('+options+')\\]|\\[/ah\\]','g');
export function projectFontToken(url){const path=String(url??'');if(!path.startsWith(fontBase))return '';const file=path.slice(fontBase.length);return validFile.test(file)?'p:'+file:'';}
const family=file=>'AHWeb_'+file.replace(/[^a-zA-Z0-9]/g,'_');
function styleFor(token){
 if(token==='b')return {fontWeight:700};if(token==='i')return {fontStyle:'italic'};if(token==='u')return {textDecoration:'underline'};
 if(token.startsWith('c:'))return {color:token.slice(2)};
 if(token.startsWith('s:'))return {fontSize:Number(token.slice(2))};
 if(token.startsWith('p:'))return {fontFamily:family(token.slice(2))+',Arial,sans-serif'};
 return {fontFamily:richFonts[token.slice(2)]};
}
function segments(input){
 const text=String(input??''), stack=[], runs=[];let last=0;
 function push(end){if(end>last)runs.push({text:text.slice(last,end),start:last,end,tokens:[...stack]});}
 for(const m of text.matchAll(tags())){
  push(m.index);last=m.index+m[0].length;
  if(!m[1]){if(stack.length)stack.pop();else runs.push({text:m[0],start:m.index,end:last,tokens:[]});}
  else stack.push(m[1]);
 }
 push(text.length);return runs;
}
export function richRuns(input){return segments(input).map(r=>({text:r.text,style:Object.assign({},...r.tokens.map(styleFor))}));}
export function hasRichText(value){return new RegExp('\\[ah:(?:'+options+')\\]').test(String(value??''));}
export function plainRichText(value){return richRuns(value).map(r=>r.text).join('');}
export function richFontCss(value){
 const files=new Set(segments(value).flatMap(r=>r.tokens.filter(t=>t.startsWith('p:')).map(t=>t.slice(2))));
 return [...files].filter(f=>validFile.test(f)).map(f=>`@font-face{font-family:${family(f)};src:url("${fontBase}${f}");font-weight:400;font-style:normal;font-display:swap}`).join('\n');
}
const group=t=>t.startsWith('p:')||t.startsWith('f:')?'font':t.split(':')[0];
// Rebuild balanced runs so styling a selection crossing existing tags never corrupts the text.
export function formatRange(value,start,end,token){
 const text=String(value??'');if(!new RegExp('^(?:'+options+')$').test(token))return {text,start,end};
 let a=Math.max(0,Math.min(start,end,text.length)),b=Math.max(a,Math.min(Math.max(start,end),text.length));
 if(a===b){a=0;b=text.length;}
 const parts=[];function add(s,t,selected){if(s)parts.push({s,t,selected});}
 for(const r of segments(text)){
  const lo=Math.max(r.start,a),hi=Math.min(r.end,b);
  if(lo>=hi){add(r.text,r.tokens,false);continue;}
  add(r.text.slice(0,lo-r.start),r.tokens,false);
  add(r.text.slice(lo-r.start,hi-r.start),[...r.tokens.filter(t=>group(t)!==group(token)),token],true);
  add(r.text.slice(hi-r.start),r.tokens,false);
 }
 if(!parts.some(p=>p.selected))return {text,start,end};
 let out='',first=null,last=null;
 for(const p of parts){out+=p.t.map(t=>'[ah:'+t+']').join('');if(p.selected&&first===null)first=out.length;out+=p.s;if(p.selected)last=out.length;out+='[/ah]'.repeat(p.t.length);}
 return {text:out,start:first,end:last};
}
