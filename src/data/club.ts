export interface HistoryMilestone {
  year: string;
  text: string;
}

// Real milestones, recovered verbatim from the old WordPress "Le projet club" page.
export const clubHistory: HistoryMilestone[] = [
  { year: "1971", text: "Naissance de la section handball, avec une équipe féminine, à l'Association Sportive Reine-Jeanne, le futur S.C.O.A." },
  { year: "1993", text: "Naissance du S.C.O.A. Handball — 110 licenciés au gymnase André Gimard." },
  { year: "1999", text: "8ᵉ de finale de la Coupe de France avec Michaël Guigou dans les rangs." },
  { year: "2010", text: "1ère montée en Nationale 3 de l'équipe masculine." },
  { year: "2016", text: "Champion de France Nationale 3 — accession en Nationale 2." },
  { year: "2021", text: "Le club devient L'Avignon Handball — ancrage dans la cité des papes." },
];

export const ffhbLabels = [
  "Formations",
  "Arbitrage",
  "Féminisation",
  "Baby Hand",
  "Beach Handball",
  "Hand Ensemble",
];

// Names only — roles/photos/bios not yet confirmed, don't invent them.
export const clubStaff = ["Geoffrey Martinez", "Jeremy Raffegeau", "Laurent Kempf", "Leo Gentil"];
