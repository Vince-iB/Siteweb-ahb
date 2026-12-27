// Étapes du Grand Voyage : ville, année des Jeux, position sur /voyage/monde.svg, km cumulés à vol d’oiseau.
export const STOPS=[
 {"name":"Avignon","year":"","xy":[201.3,122.7],"km":0,"fact":""},
 {"name":"Barcelone","year":"1992","xy":[185.6,137.1],"km":357,"fact":"1992 : les Bleus y gagnent le bronze, leur première médaille olympique."},
 {"name":"Paris","year":"2024","xy":[198.7,95.3],"km":1188,"fact":"2024 : les Bleues y décrochent l’argent."},
 {"name":"Londres","year":"2012","xy":[193.1,80.7],"km":1531,"fact":"2012 : les Bleus y gardent leur titre olympique."},
 {"name":"Berlin","year":"1936","xy":[252.5,75.2],"km":2463,"fact":"1936 : le handball entre aux Jeux. On y joue à onze, sur herbe."},
 {"name":"Munich","year":"1972","xy":[237.6,99.3],"km":2967,"fact":"1972 : le handball à sept, en salle, arrive aux Jeux."},
 {"name":"Athènes","year":"2004","xy":[279.2,156.5],"km":4463,"fact":"2004 : la Croatie y gagne l’or masculin."},
 {"name":"Moscou","year":"1980","xy":[358.5,57.8],"km":6694,"fact":"1980 : la RDA y gagne l’or masculin."},
 {"name":"Pékin","year":"2008","xy":[701.3,145.6],"km":12488,"fact":"2008 : premier titre olympique des Bleus."},
 {"name":"Séoul","year":"1988","xy":[751.6,158.8],"km":13441,"fact":"1988 : les Sud-Coréennes sont championnes olympiques à domicile."},
 {"name":"Tokyo","year":"2020","xy":[812,169.6],"km":14593,"fact":"2020 : double titre olympique pour la France, femmes et hommes."},
 {"name":"Sydney","year":"2000","xy":[867.5,566.4],"km":22419,"fact":"2000 : les Danoises gardent leur titre olympique."}
];
// Tracé entre deux étapes successives (arc de grand cercle projeté).
export const LEGS=[
 [[201.3,122.7],[185.6,137.1]],
 [[185.6,137.1],[198.7,95.3]],
 [[198.7,95.3],[193.1,80.7]],
 [[193.1,80.7],[222.9,76.9],[252.5,75.2]],
 [[252.5,75.2],[237.6,99.3]],
 [[237.6,99.3],[259.8,126.8],[279.2,156.5]],
 [[279.2,156.5],[295.9,130.5],[314.5,105.2],[335.2,80.9],[358.5,57.8]],
 [[358.5,57.8],[382.7,53.3],[407.4,50.2],[432.2,48.5],[457.1,48.5],[481.7,49.9],[505.8,52.8],[529.3,57.2],[552,63],[594.7,78.1],[633.7,97.5],[669.1,120.2],[701.3,145.6]],
 [[701.3,145.6],[726.7,151.5],[751.6,158.8]],
 [[751.6,158.8],[781.9,163.3],[812,169.6]],
 [[812,169.6],[828.7,219.2],[842,268.9],[852.4,318.5],[860.1,368],[865.3,417.5],[868.2,467.1],[868.9,516.8],[867.5,566.4]]
];
