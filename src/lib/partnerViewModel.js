export function normalizePartnerView(value,categories){
  return value==='carte'||categories.some(c=>c.id===value)?value:'tous';
}
export function partnerViewUrl(href,view){
  const url=new URL(href);
  if(view==='tous')url.searchParams.delete('vue');
  else url.searchParams.set('vue',view);
  if(view!=='carte'&&url.hash==='#carte-partenaires')url.hash='';
  return url;
}
