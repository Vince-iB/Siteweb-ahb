export interface ProjectPillar {title:string;text:string;icon:string;href:string;link:string}
/** Ce que le club fait déjà, tel que le site le décrit ailleurs (labels, conventions, engagements).
 * S'ajoute aux blocs saisis dans la Régie ; un bloc de même titre dans la Régie remplace celui d'ici. */
export const projectPillars:ProjectPillar[]=[
 {title:'Un parcours complet',icon:'fa-stairs',text:'Du BabyHand aux seniors, chacun avance à son rythme : Louveteaux, Éclaireurs, puis Chasseurs. Un jeune peut découvrir le handball ici et y jouer toute sa vie.',href:'/ahkademie',link:'L’AH’KADÉMIE'},
 {title:'Les filles à tous les niveaux',icon:'fa-venus',text:'Des U13 aux seniors, les filles ont leurs équipes, jusqu’en championnat de France avec l’entente U17 et en Nationale 3. Les plus jeunes jouent en équipes mixtes.',href:'/labels',link:'Notre label Féminisation'},
 {title:'Plus forts avec nos voisins',icon:'fa-handshake',text:'Avec les ententes Avenir 84, nous partageons joueurs, entraîneurs et gymnases avec les clubs voisins. Ensemble, nos jeunes accèdent au championnat de France sans quitter le Vaucluse.',href:'/conventions',link:'Nos conventions'},
 {title:'Apprendre à arbitrer',icon:'fa-stopwatch',text:'Arbitrer, c’est décider, expliquer et faire respecter les règles. L’école d’arbitrage forme nos jeunes et reste ouverte à toute personne qui veut essayer.',href:'/labels',link:'Notre label Arbitrage'},
 {title:'Progresser à son poste',icon:'fa-bullseye',text:'L’école de gardiens a son propre créneau chaque semaine. Les autres joueurs ont aussi des séances consacrées à leur poste, pour travailler les gestes dont ils ont besoin en match.',href:'/activites/specifique-gardien',link:'Spécifique Gardien'},
 {title:'Former ceux qui encadrent',icon:'fa-chalkboard-user',text:'Le club accueille aussi des jeunes en formation aux métiers du sport et en service civique. Ils apprennent au contact des équipes et participent à la vie du club.',href:'/un-club-engage',link:'Un club engagé'},
 {title:'Un handball ouvert à tous',icon:'fa-people-group',text:'Compétition, loisirs, beach handball ou découverte à l’école : il y a plusieurs façons de jouer, et une place pour chacun dans la meute.',href:'/equipes',link:'Trouver son équipe'},
];
