// Presentation only: keep official data and route destinations unchanged.
const particles=new Set(['de','du','des','d','la','le','les','l','à','au','aux','et','en','sur','sous','près']);
const acronyms=new Set(['cosec','cojo','ffhb','staps','as','us','mjc','cfa','ces']);
export function venueLabel(value){
 const raw=String(value??'').trim().replace(/\s+/g,' ');
 if(!raw)return '';
 // A recurring FFHandball spelling omits the accent; normalize the known hall.
 if(/^andr[eé] gimard$/iu.test(raw))return 'André Gimard';
 return raw.toLocaleLowerCase('fr-FR').replace(/\p{L}[\p{L}\p{M}\d]*/gu,(word,offset)=>acronyms.has(word)?word.toLocaleUpperCase('fr-FR'):offset>0&&particles.has(word)?word:word[0].toLocaleUpperCase('fr-FR')+word.slice(1));
}
