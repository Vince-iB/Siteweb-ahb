export function academyStage(t){const text=`${t.category||''} ${t.name||''} ${t.group||''}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(/senior|loisir|beach/i.test(text))return '';if(/baby/i.test(text))return 'louveteaux';if(/(?:U|-|M|moins de)\s*0?9(?=\b|[FM]\b)/i.test(text))return 'louveteaux';if(/(?:U|-|M|moins de)\s*(11|13)(?=\b|[FM]\b)/i.test(text))return 'eclaireurs';if(/(?:U|-|M|moins de)\s*(15|17|18)(?=\b|[FM]\b)/i.test(text))return 'chasseurs';return /louveteau/i.test(text)?'louveteaux':/eclaireur/i.test(text)?'eclaireurs':/chasseur/i.test(text)?'chasseurs':'';}
const stageNames={louveteaux:'Louveteaux',eclaireurs:'Éclaireurs',chasseurs:'Chasseurs'};
/** Catégorie affichée partout sur le site : les jeunes suivent leur âge (U9 Louveteaux, U11-U13 Éclaireurs, U15 à U18 Chasseurs), quel que soit le groupe de la Régie.
 * @param {{name?:string,category?:string,group?:string}} t @returns {string} */
export function publicCategory(t){
 const stage=stageNames[academyStage(t)];if(stage)return 'AH’KADÉMIE · '+stage;
 if(t.category)return t.category;
 if(!/s[ée]nior/i.test(t.group||''))return '';
 return /f$|f[ée]m/i.test(t.name||'')?'Seniors féminines':/m$|masc/i.test(t.name||'')?'Seniors masculins':'Seniors';
}
