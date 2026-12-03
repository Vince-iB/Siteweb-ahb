export interface AhKademieCategory {
  name: string;
  detail: string;
}

export interface AhKademieStage {
  slug: string;
  name: string;
  icon: string;
  description: string;
  categories: AhKademieCategory[];
}

// Real content recovered from the old WordPress "Ah'Kademie" page.
export const ahKademieStages: AhKademieStage[] = [
  {
    slug: "louveteaux",
    name: "Les Louveteaux",
    icon: "/images/logo-louvetaux.png",
    description:
      "Tout commence ici. Nos Louveteaux découvrent le handball dans la joie, le mouvement et le partage. Un éveil sportif pensé pour les tout-petits, encadré avec bienveillance et enthousiasme.",
    categories: [{ name: "BabyHand Mixte", detail: "3 – 6 ans" }],
  },
  {
    slug: "eclaireurs",
    name: "Les Éclaireurs",
    icon: "/images/logoeclaireurs.png",
    description:
      "La curiosité, l'apprentissage, le jeu collectif. Nos Éclaireurs construisent leurs premiers fondamentaux techniques tout en développant l'esprit d'équipe. Une étape clé dans la formation du futur handballeur.",
    categories: [
      { name: "U9 Mixte", detail: "École de handball" },
      { name: "U11 Mixte", detail: "École de handball" },
      { name: "U13 Féminins", detail: "Compétition" },
      { name: "U13 Masculins", detail: "Compétition" },
    ],
  },
  {
    slug: "chasseurs",
    name: "Les Chasseurs",
    icon: "/images/logo-chasseurs.png",
    description:
      "L'ambition prend forme. Nos Chasseurs entrent dans la compétition avec exigence et détermination. Encadrés par des éducateurs qualifiés, ils progressent vers le haut niveau tout en restant fidèles aux valeurs du club.",
    categories: [
      { name: "U15 Féminins", detail: "Compétition" },
      { name: "U17 Féminins", detail: "Compétition" },
      { name: "U17 France Féminins", detail: "Élite" },
    ],
  },
];
