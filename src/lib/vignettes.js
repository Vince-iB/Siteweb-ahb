// Images déposées dans la Régie : souvent bien plus lourdes que nécessaire à l'écran.
// Le site affiche une copie réduite ; l'original n'est jamais modifié.
export const WIDTHS={'club-logos':256,'partner-logos':480,'staff-photos':480,'ah-site-public':1600}
const FILE='[\\w-]+(?:/[\\w-]+)*\\.(?:png|jpe?g)'
const own=new RegExp(`^(${Object.keys(WIDTHS).join('|')})/${FILE}$`,'i')
/** Remplace, dans une réponse JSON brute, les adresses des images par celles des copies réduites. */
export function lightImages(text,base){
 const prefix=base.replace(/\/+$/,'').replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'/storage/v1/object/public/'
 return text.replace(new RegExp(`${prefix}((?:${Object.keys(WIDTHS).join('|')})/${FILE})(?=\\\\?")`,'gi'),'/vignettes/$1')
}
/** Chemin d'origine et largeur, ou null si l'image n'est pas du club. */
export function vignette(path){const m=own.exec(path);return m?{path,width:WIDTHS[m[1].toLowerCase()]}:null}
