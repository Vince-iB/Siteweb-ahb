// Plain text is unchanged. Only recognized, paired inline tags have a visual effect.
// No HTML, CSS, URLs or executable attributes are interpreted.
export const richFonts={
  inter:'var(--font-sans, Inter),Arial,sans-serif', impact:'Impact, "Arial Narrow", sans-serif',
  barlow:'var(--font-subtitle, "Barlow Condensed"),"Arial Narrow",sans-serif', bebas:'var(--font-display, "Bebas Neue"),Impact,sans-serif',
  arial:'Arial,sans-serif', georgia:'Georgia,serif'
};
const tags=/\[ah:(b|i|u|c:#[0-9a-fA-F]{6}|f:(?:inter|impact|barlow|bebas|arial|georgia))\]|\[\/ah\]/g;
export function richRuns(input){
 const text=String(input??''), stack=[], runs=[];let last=0;
 function push(value){if(value)runs.push({text:value,style:Object.assign({},...stack.map(item=>item.style))})}
 for(const m of text.matchAll(tags)){
  push(text.slice(last,m.index));last=m.index+m[0].length;
  if(!m[1]){if(stack.length)stack.pop();else push(m[0]);continue;}
  const token=m[1];const style=token==='b'?{fontWeight:700}:token==='i'?{fontStyle:'italic'}:token==='u'?{textDecoration:'underline'}:token.startsWith('c:')?{color:token.slice(2)}:{fontFamily:richFonts[token.slice(2)]};
  stack.push({style});
 }
 push(text.slice(last));return runs;
}
export function hasRichText(value){return /\[ah:(?:b|i|u|c:#[0-9a-fA-F]{6}|f:(?:inter|impact|barlow|bebas|arial|georgia))\]/.test(String(value??''))}
export function plainRichText(value){return richRuns(value).map(r=>r.text).join('')}
