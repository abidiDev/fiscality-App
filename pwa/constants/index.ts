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
  FPNB = "FNB", // Taxe Foncière sur les Propriétés Non Bâties
  FPB = "FB", // Taxe Foncière sur les Propriétés Bâties
  TH = "TH", // Taxe d'Habitation
  CFE = "CFE", // Cotisation Foncière des Entreprises
}

// You can keep the array version if needed:
export const taxTypesArray = Object.values(TaxTypes);

export enum FranceDepartments {
  // Auvergne-Rhône-Alpes
  AIN = "AIN",
  ALLIER = "ALLIER",
  ARDECHE = "ARDECHE",
  CANTAL = "CANTAL",
  DROME = "DROME",
  ISERE = "ISERE",
  LOIRE = "LOIRE",
  HAUTE_LOIRE = "HAUTE-LOIRE",
  PUY_DE_DOME = "PUY-DE-DOME",
  RHONE = "RHONE",
  SAVOIE = "SAVOIE",
  HAUTE_SAVOIE = "HAUTE-SAVOIE",

  // Bourgogne-Franche-Comté
  COTE_DOR = "COTE-D'OR",
  DOUBS = "DOUBS",
  JURA = "JURA",
  NIEVRE = "NIEVRE",
  HAUTE_SAONE = "HAUTE-SAONE",
  SAONE_ET_LOIRE = "SAONE-ET-LOIRE",
  YONNE = "YONNE",
  TERRITOIRE_DE_BELFORT = "TERRITOIRE-DE-BELFORT",

  // Bretagne
  COTES_DARMOR = "COTES-D'ARMOR",
  FINISTERE = "FINISTERE",
  ILLE_ET_VILAINE = "ILLE-ET-VILAINE",
  MORBIHAN = "MORBIHAN",

  // Centre-Val de Loire
  CHER = "CHER",
  EURE_ET_LOIR = "EURE-ET-LOIR",
  INDRE = "INDRE",
  INDRE_ET_LOIRE = "INDRE-ET-LOIRE",
  LOIR_ET_CHER = "LOIR-ET-CHER",
  LOIRET = "LOIRET",

  // Corse
  CORSE_DU_SUD = "CORSE-DU-SUD",
  HAUTE_CORSE = "HAUTE-CORSE",

  // Grand Est
  ARDENNES = "ARDENNES",
  AUBE = "AUBE",
  MARNE = "MARNE",
  HAUTE_MARNE = "HAUTE-MARNE",
  MEURTHE_ET_MOSELLE = "MEURTHE-ET-MOSELLE",
  MEUSE = "MEUSE",
  MOSELLE = "MOSELLE",
  BAS_RHIN = "BAS-RHIN",
  HAUT_RHIN = "HAUT-RHIN",
  VOSGES = "VOSGES",

  // Hauts-de-France
  AISNE = "AISNE",
  NORD = "NORD",
  OISE = "OISE",
  PAS_DE_CALAIS = "PAS-DE-CALAIS",
  SOMME = "SOMME",

  // Île-de-France
  PARIS = "PARIS",
  SEINE_ET_MARNE = "SEINE-ET-MARNE",
  YVELINES = "YVELINES",
  ESSONNE = "ESSONNE",
  HAUTS_DE_SEINE = "HAUTS-DE-SEINE",
  SEINE_SAINT_DENIS = "SEINE-SAINT-DENIS",
  VAL_DE_MARNE = "VAL-DE-MARNE",
  VAL_DOISE = "VAL-D'OISE",

  // Normandie
  CALVADOS = "CALVADOS",
  EURE = "EURE",
  MANCHE = "MANCHE",
  ORNE = "ORNE",
  SEINE_MARITIME = "SEINE-MARITIME",

  // Nouvelle-Aquitaine
  CHARENTE = "CHARENTE",
  CHARENTE_MARITIME = "CHARENTE-MARITIME",
  CORREZE = "CORREZE",
  CREUSE = "CREUSE",
  DORDOGNE = "DORDOGNE",
  GIRONDE = "GIRONDE",
  LANDES = "LANDES",
  LOT_ET_GARONNE = "LOT-ET-GARONNE",
  PYRENEES_ATLANTIQUES = "PYRENEES-ATLANTIQUES",
  DEUX_SEVRES = "DEUX-SEVRES",
  VIENNE = "VIENNE",
  HAUTE_VIENNE = "HAUTE-VIENNE",

  // Occitanie
  ARIEGE = "ARIEGE",
  AUDE = "AUDE",
  AVEYRON = "AVEYRON",
  GARD = "GARD",
  HAUTE_GARONNE = "HAUTE-GARONNE",
  GERS = "GERS",
  HERAULT = "HERAULT",
  LOT = "LOT",
  LOZERE = "LOZERE",
  HAUTES_PYRENEES = "HAUTES-PYRENEES",
  PYRENEES_ORIENTALES = "PYRENEES-ORIENTALES",
  TARN = "TARN",
  TARN_ET_GARONNE = "TARN-ET-GARONNE",

  // Pays de la Loire
  LOIRE_ATLANTIQUE = "LOIRE-ATLANTIQUE",
  MAINE_ET_LOIRE = "MAINE-ET-LOIRE",
  MAYENNE = "MAYENNE",
  SARTHE = "SARTHE",
  VENDEE = "VENDEE",

  // Provence-Alpes-Côte d'Azur
  ALPES_DE_HAUTE_PROVENCE = "ALPES-DE-HAUTE-PROVENCE",
  HAUTES_ALPES = "HAUTES-ALPES",
  ALPES_MARITIMES = "ALPES-MARITIMES",
  BOUCHES_DU_RHONE = "BOUCHES-DU-RHONE",
  VAR = "VAR",
  VAUCLUSE = "VAUCLUSE",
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
