// Histoire du club : repères, récits, énigmes et jeu de La Tanière.
// Règle : un fait n'entre ici que si sa source a été relue. `check` = encore à confirmer, affiché comme tel.
// Aucune photo ici : elles passent par la Régie, avec l'accord des personnes.
export type Repere={year:string;text:string;check?:boolean};
/** Complètent les repères saisis dans la Régie. Une année saisie dans la Régie l'emporte toujours. */
export const reperes:Repere[]=[
 {year:'1968',text:'Fondation de l’Association Sportive Reine-Jeanne, le club dont nous descendons.'},
 {year:'1977',text:'L’association devient le Racing Club Reine-Jeanne.'},
 {year:'1990',text:'Nouveau nom : Sporting Club Avignon.'},
 {year:'1992',text:'Le club reprend l’Olympique Avignon et devient le S.C.O.A.'},
 {year:'1995',text:'Le club de handball des Angles nous rejoint.'},
 {year:'2004',text:'Plus de 200 licenciés au handball.'},
 {year:'2008',text:'Ouverture du babyhand, pour les 3 à 6 ans.'},
 {year:'2011',text:'Les U18 dans le dernier carré du championnat de France Excellence.'},
 {year:'2014',text:'Le handball prend son indépendance : c’est l’Olympique Grand Avignon Handball.'},
 {year:'2017',text:'Une saison en Nationale 2, puis retour en Nationale 3.'},
 {year:'2018',text:'Les filles championnes de Prénationale PACA.',check:true},
 {year:'2022',text:'Les filles montent en Nationale 2.',check:true},
 {year:'2025',text:'Les U17 féminines d’Avenir 84 vice-championnes de France.'},
];
export type Recit={key:string;when:string;title:string;body:string[];source:string;check?:boolean};
export const recits:Recit[]=[
 {key:'le-h',when:'Avant 1968',title:'Le mystérieux « H »',check:true,body:['Un ancien raconte une équipe masculine que tout le monde appelait « le H ». Elle aurait joué en division nationale vers 1963, d’abord à la cité Louis-Gros, puis à Champfleury.','Aucune archive ne le confirme pour l’instant. Si vous avez connu « le H », vous détenez la première page de notre histoire.'],source:'Témoignage d’un ancien du club'},
 {key:'reine-jeanne',when:'1968',title:'Tout part de la Reine-Jeanne',body:['Notre histoire commence dans un quartier. En 1968, l’Association Sportive Reine-Jeanne voit le jour, avec Roland Montet à sa tête. Il le restera jusqu’à la fin 2004.','Au début, on y joue au foot. Puis viennent le judo, l’aïkido et, en 1971, le handball. Ce sont des filles qui ouvrent le bal : la section naît avec l’inscription d’une équipe féminine.','Qui étaient ces pionnières ? Nous cherchons leurs noms et leur photo.'],source:'Présentation du S.C.O.A., 2011 (ledondesoi.fr)'},
 {key:'scoa',when:'1992',title:'Un club de foot en faillite, et voilà le S.C.O.A.',body:['En 1990, l’association devient le Sporting Club Avignon. Deux ans plus tard, l’Olympique Avignon, club de foot de la ville, dépose le bilan. Le Sporting le rachète et prend le nom de S.C.O.A.','En 1994, le football s’en va. Il reste le judo, les arts martiaux et le handball. L’année suivante, le club de handball des Angles traverse le Rhône pour nous rejoindre.'],source:'Présentation du S.C.O.A., 2011 (ledondesoi.fr)'},
 {key:'monaco',when:'1999',title:'L’année où Monaco est tombé',body:['Il a 16 ans, un maillot numéro 4 et vient d’Apt, où il n’y avait plus d’équipe à son niveau. Michaël Guigou passe une saison à Avignon, doublement surclassé.','Avignon joue alors en Prénationale. En Coupe de France, le petit poucet élimine pourtant Monaco, pensionnaire de deuxième division. Le club finit deuxième de son championnat et gagne la Coupe de Provence. Repéré, Guigou part à Montpellier.','Huitième ou quart de finale ? La Ligue parle d’un quart, le club d’un huitième. Vous étiez dans les tribunes ? Départagez-nous.'],source:'Ligue nationale de handball, 2017, et notice du club de Lille, 2011'},
 {key:'u18',when:'2011',title:'La bande des U18',body:['Juin 2011, à Villeneuve-d’Ascq : les U18 du S.C.O.A. disputent le tour final du championnat de France Excellence.','Pour la troisième place, ils tiennent tête à Lille jusqu’aux dernières minutes et s’inclinent 33 à 30, avec 8 buts de Léo Martinez, futur joueur professionnel. « Petits » oui, mais costauds, écrit le club adverse.'],source:'Lille Métropole HBCV, juin 2011'},
 {key:'invaincus',when:'2016',title:'23 matchs, 23 victoires',body:['22 matchs de championnat, 22 victoires. Le 18 juin 2016, à la Halle Carpentier à Paris, il reste une marche : Château-Morange, champion d’outre-mer.','Menés 7 à 4, les hommes de Robert Michel renversent le match et gagnent 32 à 28. Avignon est champion de France de Nationale 3.'],source:'FFHandball et HandNews, juin 2016'},
 {key:'gimard',when:'2022',title:'Les confettis de Gimard',check:true,body:['Le 7 mai 2022, Gimard explose. Les filles battent Grasse 26 à 23 et montent en Nationale 2.','Vous y étiez, sur le terrain ou en tribune ? Racontez-nous la soirée.'],source:'Dossier du club, d’après Le Dauphiné Libéré'},
 {key:'paris',when:'2025',title:'Les petits poucets de Paris',body:['Personne ne les attendait là. Les U17 féminines d’Avenir 84, l’entente de plusieurs clubs du Vaucluse, éliminent Besançon 32 à 25 en quart, puis le favori Dijon 31 à 28 en demi-finale.','En finale, la marche est trop haute face à Stella Saint-Maur (25-35). Elles rentrent vice-championnes de France.'],source:'Magazine de la Ville d’Avignon, juillet 2025'},
];
export const enigmes:{key:string;title:string;body:string}[]=[
 {key:'q-le-h',title:'C’était quoi, « le H » ?',body:'Une équipe d’hommes des années 60, à Louis-Gros puis Champfleury. Son vrai nom ? Son niveau ?'},
 {key:'q-pionnieres',title:'Qui étaient les pionnières de 1971 ?',body:'La section est née avec une équipe de filles. Il nous manque tous les prénoms.'},
 {key:'q-coupe',title:'Huitième ou quart de finale en 1999 ?',body:'Deux sources, deux réponses. Un billet, un article ou un souvenir suffit.'},
 {key:'q-logo',title:'À quoi ressemblait le logo du S.C.O.A. Handball ?',body:'Un maillot, un fanion, un papier à en-tête : dites-nous ce que vous avez gardé.'},
 {key:'q-titre',title:'Quel titre fédéral ont gagné les filles ?',body:'Un ancien s’en souvient, mais ni de l’année ni de la catégorie.'},
 {key:'q-u18',title:'Qui a la photo des U18 de 2011 en grand ?',body:'La seule copie retrouvée est minuscule. L’original dort peut-être dans un téléphone.'},
];
export const questions:{text:string;year:number;options:number[];after:string}[]=[
 {text:'La section handball naît, avec une équipe de filles.',year:1971,options:[1971,1984,1993],after:'C’était à l’Association Sportive Reine-Jeanne.'},
 {text:'Le club prend le nom de S.C.O.A.',year:1992,options:[1977,1985,1992],after:'Il venait de reprendre l’Olympique Avignon.'},
 {text:'Le club de handball des Angles nous rejoint.',year:1995,options:[1995,2003,2009],after:'Le Rhône n’a pas suffi à nous séparer.'},
 {text:'Michaël Guigou, 16 ans, joue la Coupe de France avec nous.',year:1999,options:[1994,1999,2004],after:'Il partira ensuite à Montpellier.'},
 {text:'Les tout-petits arrivent : le babyhand ouvre.',year:2008,options:[1998,2008,2015],after:'Pour les 3 à 6 ans.'},
 {text:'Les garçons montent en Nationale 3 pour la première fois.',year:2010,options:[2001,2006,2010],after:'Au bout de la saison 2009-2010.'},
 {text:'Le handball devient un club à part entière.',year:2014,options:[2008,2014,2019],after:'Son nom : Olympique Grand Avignon Handball.'},
 {text:'Champions de France de Nationale 3, sans une défaite.',year:2016,options:[2012,2016,2020],after:'23 matchs, 23 victoires.'},
];
/** Vidéos à voir ailleurs, posées sur l'année dont elles parlent. */
export const videos:{year:number;title:string;detail:string;href:string}[]=[
 {year:2016,title:'Interview de Bernard Lorenzi, président de l’OGAHB',detail:'Décembre 2016, par Hand’Fauteuil Mazan',href:'https://www.youtube.com/watch?v=TOr9ieLqe1M'},
];
