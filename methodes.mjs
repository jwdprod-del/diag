import { roadSurvey } from './enrobes.mjs'
import { visualControl } from './content.mjs'

export const steps = [
  ['Étude du dossier', 'Nous examinons le programme de travaux, les plans, les rapports disponibles et les contraintes du bâtiment. Les informations manquantes sont précisées avec vous.'],
  ['Préparation de la visite', 'Nous convenons des accès, des horaires et des conditions d’intervention, notamment en site occupé. Une visite préalable peut aider à définir le périmètre et à établir le devis.'],
  ['Intervention sur site', 'Nous localisons les éléments examinés, adaptons les moyens de protection et d’investigation à la mission et documentons les limites rencontrées.'],
  ['Restitution', 'Le rapport présente le périmètre examiné, les constats et, selon la mission, les résultats des analyses, les croquis de repérage et les investigations à compléter.']
]

export const methods = [
  {
    id: 'amiante-avant-travaux',
    title: 'Amiante avant travaux',
    context: 'Rénovation, réhabilitation, curage et interventions ciblées sur le bâti.',
    scope: 'Le repérage s’appuie sur les travaux prévus et les ouvrages qu’ils peuvent affecter, par exemple les sols, colles, cloisons, plafonds, façades et réseaux.',
    method: 'L’examen des documents et l’inspection sur place orientent les investigations. Selon les matériaux et les informations disponibles, des prélèvements identifiés et localisés sont transmis à un laboratoire accrédité pour les analyses concernées.',
    report: 'Les résultats sont rattachés aux matériaux et zones examinés. Les parties inaccessibles et les investigations restant à réaliser sont identifiées lorsque le repérage doit être complété.',
    source: ['INRS · Repérage avant travaux', 'https://www.inrs.fr/publications/juridique/focus-juridiques/focus-juridique-reperage-amiante-avant-travaux.html']
  },
  {
    id: 'amiante-avant-demolition',
    title: 'Amiante avant démolition',
    context: 'Déconstruction totale ou démolition partielle avec des ouvrages conservés.',
    scope: 'Le programme et les plans permettent d’identifier les bâtiments, niveaux ou volumes concernés. Pour une démolition partielle, précisez aussi les éléments conservés et les interfaces avec les zones déposées.',
    method: 'La visite tient compte des accès, de l’état du bâtiment et des ouvrages masqués. Les investigations et les éventuels prélèvements sont définis selon le périmètre de la mission et les conditions d’intervention.',
    report: 'La restitution indique les matériaux repérés, leur localisation, les résultats disponibles et les parties qui nécessitent un accès ou une investigation complémentaire.',
    source: ['Légifrance · Repérage avant démolition', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000024140871']
  },
  {
    id: visualControl.slug,
    title: visualControl.name,
    context: 'Examen visuel des surfaces traitées après retrait ou confinement de matériaux contenant de l’amiante.',
    scope: 'Le repérage initial, les plans et le dossier de travaux permettent d’identifier les surfaces traitées, les limites de la zone et l’étape à examiner.',
    method: 'Après le traitement et le nettoyage, l’examen porte sur les surfaces accessibles. L’opérateur recherche les résidus visibles et relève les écarts. En présence d’un confinement, les étapes se coordonnent avec sa dépose.',
    report: 'Le compte rendu indique l’étape, les zones vues, les observations, les écarts localisés et la conclusion. Les résultats d’empoussièrement dans l’air relèvent d’un contrôle distinct.',
    source: visualControl.sources[1]
  },
  {
    id: roadSurvey.slug,
    title: roadSurvey.name,
    context: 'Chaussées, voies d’accès et parkings extérieurs avant rabotage, fraisage ou démolition.',
    scope: 'L’emprise, la profondeur de travaux et l’historique des reprises de chaussée guident le choix des points.',
    method: 'Quand ils sont nécessaires, les carottages documentent les couches de chaussée concernées. Les points et les couches sont identifiés séparément avant transmission des échantillons au laboratoire.',
    report: 'Les résultats amiante et HAP sont rattachés au point, à la profondeur et aux couches analysées. Le rapport précise les zones examinées et les limites de l’intervention.',
    source: roadSurvey.sources[0]
  },
  {
    id: 'plomb',
    title: 'Plomb',
    context: 'Revêtements du bâtiment et repérage ciblé avant intervention.',
    scope: 'Pour une rénovation, décrivez les peintures, revêtements et supports qui seront touchés. Pour un constat de risque d’exposition au plomb (CREP), indiquez le contexte de la demande, par exemple une vente ou une location.',
    method: 'Les revêtements et supports concernés sont localisés. Selon la mission, les mesures peuvent notamment être réalisées par fluorescence X, avec des analyses complémentaires lorsque la situation le justifie.',
    report: 'Le rapport rassemble les emplacements examinés, les résultats et les limites de l’intervention. Pour les travaux, ces éléments aident à préparer l’évaluation du risque propre au chantier.',
    source: ['INRS · Interventions sur les peintures contenant du plomb', 'https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6374.pdf']
  },
  {
    id: 'termites',
    title: 'Termites',
    context: 'Recherche d’indices de présence dans les parties accessibles du bien.',
    scope: 'L’adresse du bien, le motif de la demande, les lots et dépendances concernés définissent le périmètre de la visite.',
    method: 'L’examen visuel cible les zones accessibles et les éléments susceptibles de révéler des indices. Des sondages adaptés peuvent compléter l’examen des bois accessibles.',
    report: 'Le rapport localise les indices relevés et indique les parties visitées ainsi que les zones qui n’ont pas pu être examinées.',
    source: ['Service Public · Diagnostic termites', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F3150']
  }
]
