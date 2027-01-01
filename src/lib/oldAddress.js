// Ancienne adresse du site : elle mène à l'adresse définitive dès que SITE_URL la contient. Sans effet avant.
export const OLD_HOST='siteweb-ahb-ruby.vercel.app';
/** Temporaire (307) : rien n'est retenu par les navigateurs, un retour arrière reste possible. L'API et les images répondent toujours. */
export function oldAddressRedirects(siteUrl){
 let site;try{site=new URL(siteUrl||'');}catch{return [];}
 if(site.protocol!=='https:'||site.hostname.endsWith('.vercel.app'))return [];
 return [{source:'/:path((?!api/|images/|vignettes/|_next/).*)',has:[{type:/** @type {'host'} */('host'),value:OLD_HOST.replaceAll('.','\\.')}],destination:site.origin+'/:path',permanent:false}];
}
