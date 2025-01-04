export enum FranceRegions {
  // Metropolitan France
  AUVERGNE_RHONE_ALPES = "Auvergne-Rhône-Alpes",
  BOURGOGNE_FRANCHE_COMTE = "Bourgogne-Franche-Comté",
  BRETAGNE = "Bretagne",
  CENTRE_VAL_DE_LOIRE = "Centre-Val de Loire",
  CORSE = "Corse",
  GRAND_EST = "Grand Est",
  HAUTS_DE_FRANCE = "Hauts-de-France",
  ILE_DE_FRANCE = "Île-de-France",
  NORMANDIE = "Normandie",
  NOUVELLE_AQUITAINE = "Nouvelle-Aquitaine",
  OCCITANIE = "Occitanie",
  PAYS_DE_LA_LOIRE = "Pays de la Loire",
  PROVENCE_ALPES_COTE_DAZUR = "Provence-Alpes-Côte d'Azur",

  // Overseas Regions (DOM)
  GUADELOUPE = "Guadeloupe",
  MARTINIQUE = "Martinique",
  GUYANE = "Guyane",
  LA_REUNION = "La Réunion",
  MAYOTTE = "Mayotte",
}

export const FranceRegionsColors: Record<FranceRegions, string> = {
  // Metropolitan France
  [FranceRegions.AUVERGNE_RHONE_ALPES]: "#FF6B6B",
  [FranceRegions.BOURGOGNE_FRANCHE_COMTE]: "#4ECDC4",
  [FranceRegions.BRETAGNE]: "#45B7D1",
  [FranceRegions.CENTRE_VAL_DE_LOIRE]: "#96CEB4",
  [FranceRegions.CORSE]: "#FF7F50",
  [FranceRegions.GRAND_EST]: "#9B59B6",
  [FranceRegions.HAUTS_DE_FRANCE]: "#3498DB",
  [FranceRegions.ILE_DE_FRANCE]: "#E74C3C",
  [FranceRegions.NORMANDIE]: "#2ECC71",
  [FranceRegions.NOUVELLE_AQUITAINE]: "#F1C40F",
  [FranceRegions.OCCITANIE]: "#E67E22",
  [FranceRegions.PAYS_DE_LA_LOIRE]: "#1ABC9C",
  [FranceRegions.PROVENCE_ALPES_COTE_DAZUR]: "#D35400",

  // Overseas Regions (DOM)
  [FranceRegions.GUADELOUPE]: "#8E44AD",
  [FranceRegions.MARTINIQUE]: "#2C3E50",
  [FranceRegions.GUYANE]: "#27AE60",
  [FranceRegions.LA_REUNION]: "#E84393",
  [FranceRegions.MAYOTTE]: "#6C5CE7",
};

export enum TaxTypes {
  TFPNB = "TFPNB", // Taxe Foncière sur les Propriétés Non Bâties
  TFPB = "TFPB", // Taxe Foncière sur les Propriétés Bâties
  TH = "TH", // Taxe d'Habitation
  CFE = "CFE", // Cotisation Foncière des Entreprises
}

// You can keep the array version if needed:
export const taxTypesArray = Object.values(TaxTypes);

export enum FranceDepartments {
  // Auvergne-Rhône-Alpes
  AIN = "Ain",
  ALLIER = "Allier",
  ARDECHE = "Ardèche",
  CANTAL = "Cantal",
  DROME = "Drôme",
  ISERE = "Isère",
  LOIRE = "Loire",
  HAUTE_LOIRE = "Haute-Loire",
  PUY_DE_DOME = "Puy-de-Dôme",
  RHONE = "Rhône",
  SAVOIE = "Savoie",
  HAUTE_SAVOIE = "Haute-Savoie",

  // Bourgogne-Franche-Comté
  COTE_DOR = "Côte-d'Or",
  DOUBS = "Doubs",
  JURA = "Jura",
  NIEVRE = "Nièvre",
  HAUTE_SAONE = "Haute-Saône",
  SAONE_ET_LOIRE = "Saône-et-Loire",
  YONNE = "Yonne",
  TERRITOIRE_DE_BELFORT = "Territoire de Belfort",

  // Bretagne
  COTES_DARMOR = "Côtes-d'Armor",
  FINISTERE = "Finistère",
  ILLE_ET_VILAINE = "Ille-et-Vilaine",
  MORBIHAN = "Morbihan",

  // Centre-Val de Loire
  CHER = "Cher",
  EURE_ET_LOIR = "Eure-et-Loir",
  INDRE = "Indre",
  INDRE_ET_LOIRE = "Indre-et-Loire",
  LOIR_ET_CHER = "Loir-et-Cher",
  LOIRET = "Loiret",

  // Corse
  CORSE_DU_SUD = "Corse-du-Sud",
  HAUTE_CORSE = "Haute-Corse",

  // Grand Est
  ARDENNES = "Ardennes",
  AUBE = "Aube",
  MARNE = "Marne",
  HAUTE_MARNE = "Haute-Marne",
  MEURTHE_ET_MOSELLE = "Meurthe-et-Moselle",
  MEUSE = "Meuse",
  MOSELLE = "Moselle",
  BAS_RHIN = "Bas-Rhin",
  HAUT_RHIN = "Haut-Rhin",
  VOSGES = "Vosges",

  // Hauts-de-France
  AISNE = "Aisne",
  NORD = "Nord",
  OISE = "Oise",
  PAS_DE_CALAIS = "Pas-de-Calais",
  SOMME = "Somme",

  // Île-de-France
  PARIS = "Paris",
  SEINE_ET_MARNE = "Seine-et-Marne",
  YVELINES = "Yvelines",
  ESSONNE = "Essonne",
  HAUTS_DE_SEINE = "Hauts-de-Seine",
  SEINE_SAINT_DENIS = "Seine-Saint-Denis",
  VAL_DE_MARNE = "Val-de-Marne",
  VAL_DOISE = "Val-d'Oise",

  // Normandie
  CALVADOS = "Calvados",
  EURE = "Eure",
  MANCHE = "Manche",
  ORNE = "Orne",
  SEINE_MARITIME = "Seine-Maritime",

  // Nouvelle-Aquitaine
  CHARENTE = "Charente",
  CHARENTE_MARITIME = "Charente-Maritime",
  CORREZE = "Corrèze",
  CREUSE = "Creuse",
  DORDOGNE = "Dordogne",
  GIRONDE = "Gironde",
  LANDES = "Landes",
  LOT_ET_GARONNE = "Lot-et-Garonne",
  PYRENEES_ATLANTIQUES = "Pyrénées-Atlantiques",
  DEUX_SEVRES = "Deux-Sèvres",
  VIENNE = "Vienne",
  HAUTE_VIENNE = "Haute-Vienne",

  // Occitanie
  ARIEGE = "Ariège",
  AUDE = "Aude",
  AVEYRON = "Aveyron",
  GARD = "Gard",
  HAUTE_GARONNE = "Haute-Garonne",
  GERS = "Gers",
  HERAULT = "Hérault",
  LOT = "Lot",
  LOZERE = "Lozère",
  HAUTES_PYRENEES = "Hautes-Pyrénées",
  PYRENEES_ORIENTALES = "Pyrénées-Orientales",
  TARN = "Tarn",
  TARN_ET_GARONNE = "Tarn-et-Garonne",

  // Pays de la Loire
  LOIRE_ATLANTIQUE = "Loire-Atlantique",
  MAINE_ET_LOIRE = "Maine-et-Loire",
  MAYENNE = "Mayenne",
  SARTHE = "Sarthe",
  VENDEE = "Vendée",

  // Provence-Alpes-Côte d'Azur
  ALPES_DE_HAUTE_PROVENCE = "Alpes-de-Haute-Provence",
  HAUTES_ALPES = "Hautes-Alpes",
  ALPES_MARITIMES = "Alpes-Maritimes",
  BOUCHES_DU_RHONE = "Bouches-du-Rhône",
  VAR = "Var",
  VAUCLUSE = "Vaucluse",
}

export const FranceDepartmentsColors: Record<FranceDepartments, string> = {
  // Auvergne-Rhône-Alpes
  [FranceDepartments.AIN]: "#FF6B6B",
  [FranceDepartments.ALLIER]: "#4ECDC4",
  [FranceDepartments.ARDECHE]: "#45B7D1",
  [FranceDepartments.CANTAL]: "#96CEB4",
  [FranceDepartments.DROME]: "#FF7F50",
  [FranceDepartments.ISERE]: "#9B59B6",
  [FranceDepartments.LOIRE]: "#3498DB",
  [FranceDepartments.HAUTE_LOIRE]: "#E74C3C",
  [FranceDepartments.PUY_DE_DOME]: "#2ECC71",
  [FranceDepartments.RHONE]: "#F1C40F",
  [FranceDepartments.SAVOIE]: "#E67E22",
  [FranceDepartments.HAUTE_SAVOIE]: "#1ABC9C",

  // Bourgogne-Franche-Comté
  [FranceDepartments.COTE_DOR]: "#8E44AD",
  [FranceDepartments.DOUBS]: "#2C3E50",
  [FranceDepartments.JURA]: "#27AE60",
  [FranceDepartments.NIEVRE]: "#E84393",
  [FranceDepartments.HAUTE_SAONE]: "#6C5CE7",
  [FranceDepartments.SAONE_ET_LOIRE]: "#FD79A8",
  [FranceDepartments.YONNE]: "#00B894",
  [FranceDepartments.TERRITOIRE_DE_BELFORT]: "#55EFC4",

  // Bretagne
  [FranceDepartments.COTES_DARMOR]: "#81ECEC",
  [FranceDepartments.FINISTERE]: "#74B9FF",
  [FranceDepartments.ILLE_ET_VILAINE]: "#A29BFE",
  [FranceDepartments.MORBIHAN]: "#DFE6E9",

  // Centre-Val de Loire
  [FranceDepartments.CHER]: "#00CEC9",
  [FranceDepartments.EURE_ET_LOIR]: "#0984E3",
  [FranceDepartments.INDRE]: "#6C5CE7",
  [FranceDepartments.INDRE_ET_LOIRE]: "#B2BEC3",
  [FranceDepartments.LOIR_ET_CHER]: "#636E72",
  [FranceDepartments.LOIRET]: "#FF7675",

  // Corse
  [FranceDepartments.CORSE_DU_SUD]: "#FDCB6E",
  [FranceDepartments.HAUTE_CORSE]: "#E17055",

  // Grand Est
  [FranceDepartments.ARDENNES]: "#D63031",
  [FranceDepartments.AUBE]: "#E84393",
  [FranceDepartments.MARNE]: "#6C5CE7",
  [FranceDepartments.HAUTE_MARNE]: "#00B894",
  [FranceDepartments.MEURTHE_ET_MOSELLE]: "#00CEC9",
  [FranceDepartments.MEUSE]: "#0984E3",
  [FranceDepartments.MOSELLE]: "#6C5CE7",
  [FranceDepartments.BAS_RHIN]: "#B2BEC3",
  [FranceDepartments.HAUT_RHIN]: "#636E72",
  [FranceDepartments.VOSGES]: "#FF7675",

  // Hauts-de-France
  [FranceDepartments.AISNE]: "#FDCB6E",
  [FranceDepartments.NORD]: "#E17055",
  [FranceDepartments.OISE]: "#D63031",
  [FranceDepartments.PAS_DE_CALAIS]: "#E84393",
  [FranceDepartments.SOMME]: "#6C5CE7",

  // Île-de-France
  [FranceDepartments.PARIS]: "#00B894",
  [FranceDepartments.SEINE_ET_MARNE]: "#00CEC9",
  [FranceDepartments.YVELINES]: "#0984E3",
  [FranceDepartments.ESSONNE]: "#6C5CE7",
  [FranceDepartments.HAUTS_DE_SEINE]: "#B2BEC3",
  [FranceDepartments.SEINE_SAINT_DENIS]: "#636E72",
  [FranceDepartments.VAL_DE_MARNE]: "#FF7675",
  [FranceDepartments.VAL_DOISE]: "#FDCB6E",

  // Normandie
  [FranceDepartments.CALVADOS]: "#E17055",
  [FranceDepartments.EURE]: "#D63031",
  [FranceDepartments.MANCHE]: "#E84393",
  [FranceDepartments.ORNE]: "#6C5CE7",
  [FranceDepartments.SEINE_MARITIME]: "#00B894",

  // Nouvelle-Aquitaine
  [FranceDepartments.CHARENTE]: "#00CEC9",
  [FranceDepartments.CHARENTE_MARITIME]: "#0984E3",
  [FranceDepartments.CORREZE]: "#6C5CE7",
  [FranceDepartments.CREUSE]: "#B2BEC3",
  [FranceDepartments.DORDOGNE]: "#636E72",
  [FranceDepartments.GIRONDE]: "#FF7675",
  [FranceDepartments.LANDES]: "#FDCB6E",
  [FranceDepartments.LOT_ET_GARONNE]: "#E17055",
  [FranceDepartments.PYRENEES_ATLANTIQUES]: "#D63031",
  [FranceDepartments.DEUX_SEVRES]: "#E84393",
  [FranceDepartments.VIENNE]: "#6C5CE7",
  [FranceDepartments.HAUTE_VIENNE]: "#00B894",

  // Occitanie
  [FranceDepartments.ARIEGE]: "#00CEC9",
  [FranceDepartments.AUDE]: "#0984E3",
  [FranceDepartments.AVEYRON]: "#6C5CE7",
  [FranceDepartments.GARD]: "#B2BEC3",
  [FranceDepartments.HAUTE_GARONNE]: "#636E72",
  [FranceDepartments.GERS]: "#FF7675",
  [FranceDepartments.HERAULT]: "#FDCB6E",
  [FranceDepartments.LOT]: "#E17055",
  [FranceDepartments.LOZERE]: "#D63031",
  [FranceDepartments.HAUTES_PYRENEES]: "#E84393",
  [FranceDepartments.PYRENEES_ORIENTALES]: "#6C5CE7",
  [FranceDepartments.TARN]: "#00B894",
  [FranceDepartments.TARN_ET_GARONNE]: "#00CEC9",

  // Pays de la Loire
  [FranceDepartments.LOIRE_ATLANTIQUE]: "#0984E3",
  [FranceDepartments.MAINE_ET_LOIRE]: "#6C5CE7",
  [FranceDepartments.MAYENNE]: "#B2BEC3",
  [FranceDepartments.SARTHE]: "#636E72",
  [FranceDepartments.VENDEE]: "#FF7675",

  // Provence-Alpes-Côte d'Azur
  [FranceDepartments.ALPES_DE_HAUTE_PROVENCE]: "#FDCB6E",
  [FranceDepartments.HAUTES_ALPES]: "#E17055",
  [FranceDepartments.ALPES_MARITIMES]: "#D63031",
  [FranceDepartments.BOUCHES_DU_RHONE]: "#E84393",
  [FranceDepartments.VAR]: "#6C5CE7",
  [FranceDepartments.VAUCLUSE]: "#00B894",
};
