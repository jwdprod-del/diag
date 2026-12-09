import { roadSurvey } from './enrobes.mjs'

export const departments = [
  ['75','Paris','paris','Appartements, commerces et immeubles en copropriété'],
  ['77','Seine-et-Marne','seine-et-marne','Maisons, ensembles immobiliers et bâtiments d’activité'],
  ['78','Yvelines','yvelines','Maisons, résidences et sites professionnels'],
  ['91','Essonne','essonne','Rénovation d’immeubles, chantiers tertiaires et démolitions'],
  ['92','Hauts-de-Seine','hauts-de-seine','Chantiers à Fontenay-aux-Roses et dans le département'],
  ['93','Seine-Saint-Denis','seine-saint-denis','Réhabilitations, logements et bâtiments d’activité'],
  ['94','Val-de-Marne','val-de-marne','Chantiers en copropriété, logements et locaux tertiaires'],
  ['95','Val-d’Oise','val-d-oise','Maisons, équipements et locaux professionnels']
]
export const services = [
  ['amiante-avant-travaux','Amiante avant travaux','Repérage des matériaux susceptibles d’être touchés par vos travaux de rénovation, de réhabilitation, de curage ou de maintenance.','Indiquez les zones et ouvrages concernés : sols, cloisons, plafonds, façades, réseaux et locaux techniques. Un programme détaillé permet de définir le périmètre à étudier.','↗'],
  ['amiante-avant-demolition','Amiante avant démolition','Étude du périmètre de démolition totale ou partielle et des accès, à partir de votre programme et des documents du bâtiment.','Pour des travaux de démolition partielle, précisez les parties déposées et celles conservées. Joignez les plans du périmètre. Signalez les parties inaccessibles, les contraintes d’accès et l’état d’occupation.','▤'],
  ['plomb','Plomb','Évaluation des besoins de repérage du plomb selon la nature du bâtiment et le projet.','Pour préparer un chantier, indiquez quels supports ou revêtements seront percés, poncés, décapés, déposés ou démolis. Précisez si vous cherchez un repérage ciblé ou un constat de risque d’exposition au plomb dans le cadre d’une vente ou d’une location.','◈'],
  ['termites','Termites','État relatif à la présence de termites selon le bien, la commune et le contexte de la mission.','Indiquez le motif de votre demande et les parties à examiner. La situation du bien et les prescriptions locales permettent de préciser la prestation utile.','⌂']
]
export const questions = [
  ['Quand faut-il faire un repérage amiante avant travaux ?','Lorsque les travaux risquent d’exposer des travailleurs à l’amiante, le donneur d’ordre doit faire rechercher sa présence avant l’opération. Pour un bâtiment dont le permis est antérieur au 1er juillet 1997, examinez la question dès la préparation du chantier.'],
  ['Le DTA ou un diagnostic de vente suffit-il ?','Les rapports existants sont utiles à l’étude. Il faut vérifier qu’ils couvrent les matériaux, les parties du bâtiment et les ouvrages touchés par le programme de travaux.'],
  ['Quels documents préparer pour obtenir un devis ?','Joignez si possible les plans du périmètre, le programme de travaux ou le CCTP, et les anciens rapports amiante. Indiquez les accès, l’occupation des locaux et la date prévue pour démarrer.'],
  ['Puis-je demander une visite préalable ?','Oui. Cochez la case dans le formulaire et indiquez vos disponibilités. Une visite peut aider à préciser le périmètre, les conditions d’accès et les contraintes avant de chiffrer la mission.'],
  ['Combien coûte un repérage amiante avant travaux ?','Le tarif dépend notamment du périmètre, des accès, de la complexité du bâtiment et des investigations et analyses nécessaires. Le devis est établi après étude des éléments transmis.'],
  ['Quel délai prévoir avant le démarrage du chantier ?','Transmettez votre date cible dès la demande. Le délai dépend des possibilités d’accès, de la mission et des éventuelles analyses en laboratoire.'],
  ['Quelle différence entre un repérage avant travaux et avant démolition ?','Avant travaux, le repérage est défini par les zones et ouvrages affectés par le projet. Pour une démolition, le périmètre à examiner doit correspondre aux parties du bâtiment concernées par la démolition.'],
  ['Puis-je demander un devis si je n’ai pas les plans ?','Oui. Décrivez le bâtiment, les niveaux, les locaux et les interventions prévues. Vous pouvez joindre des photos et préciser si une visite est souhaitée.'],
  ['Le site est occupé, comment le signaler ?','Indiquez les heures d’accès, les zones occupées et les restrictions propres au bâtiment. Ces éléments permettent de prévoir les conditions d’intervention et la coordination avec le site.']
]
export const references = [
  ['SNCF','https://www.groupe-sncf.com/','logo-sncf'],
  ['CDC Habitat','https://groupe-cdc-habitat.com/','logo-cdc-habitat'],
  ['RATP','https://www.ratp.fr/groupe-ratp','logo-groupe-ratp'],
  ['Groupe Legendre','https://www.groupe-legendre.com/','logo-groupe-legendre'],
  ['VINCI Construction','https://www.vinci-construction.com/','logo-vinci-construction'],
  ['Bouygues Construction','https://www.bouygues-construction.com/','logo-bouygues-construction'],
  ['Direction générale de l’armement','https://www.defense.gouv.fr/dga','logo-direction-generale-armement']
]

export const visualControl = {
  slug: 'controle-visuel-apres-desamiantage',
  name: 'Contrôle visuel après désamiantage',
  description: 'Examen visuel des surfaces traitées après retrait ou confinement de matériaux amiantés à Paris et en Île-de-France. Intervention avant restitution des locaux, selon le périmètre et le phasage du chantier.',
  documents: 'Transmettez les plans des zones traitées, le repérage initial, le descriptif des travaux et le calendrier. Précisez l’étape à programmer, les accès et le contact de l’entreprise de désamiantage.',
  sources: [
    ['Code de la santé publique · Article R. 1334-29-3','https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000024117053'],
    ['AFNOR · NF X 46-021, septembre 2021','https://www.boutique.afnor.org/fr-fr/norme/nf-x46021/traitement-de-lamiante-dans-les-immeubles-batis-examen-visuel-des-surfaces-/fa199195/262794']
  ],
  questions: [
    ['À quoi sert le contrôle visuel après désamiantage ?','Aussi appelé examen visuel des surfaces traitées, il vérifie l’état des zones concernées par les travaux. L’opérateur recherche notamment des résidus visibles et relève les écarts ou les parties non examinées.'],
    ['L’examen visuel après désamiantage est-il obligatoire ?','L’article R. 1334-29-3 du Code de la santé publique prévoit, dans les situations qu’il vise, un examen visuel avant restitution après traitement de matériaux de la liste A. Il s’applique aussi aux travaux sur des matériaux de la liste B réalisés à l’intérieur de bâtiments occupés ou fréquentés. Le dossier permet de déterminer les dispositions applicables.'],
    ['Quand programmer la première et la deuxième étape ?','Lorsqu’un confinement est en place, le phasage de la mission distingue une première étape avant sa dépose et une seconde après sa dépose. Réservez les créneaux avec l’entreprise de désamiantage en tenant compte des zones, des accès et du calendrier de restitution.'],
    ['Qui commande le contrôle visuel ?','Dans les cas prévus par le Code de la santé publique, le propriétaire fait procéder à l’examen. En pratique, son représentant, le syndic ou le maître d’ouvrage peut coordonner la mission avec l’entreprise de désamiantage.'],
    ['Quelle différence entre examen visuel et mesure d’empoussièrement ?','L’examen porte sur les surfaces visibles. La mesure d’empoussièrement porte sur les fibres d’amiante dans l’air. Ces contrôles se complètent selon le cadre applicable. Le compte rendu visuel ne donne aucun résultat de mesure d’air.'],
    ['Quels documents fournir pour obtenir un devis ?','Joignez vos plans ou croquis, le rapport de repérage initial, le descriptif des travaux, le phasage et les dates souhaitées. Indiquez les surfaces ou ouvrages traités et les contraintes d’accès.'],
    ['Que se passe-t-il si des résidus visibles sont relevés ?','Le compte rendu localise les écarts constatés. Selon le résultat, une reprise du nettoyage ou du traitement et un nouvel examen peuvent être nécessaires avant de poursuivre les opérations de restitution.'],
    ['Quel document est remis après la visite ?','Le compte rendu précise la zone et l’étape examinées, les observations, les limites de l’examen et la conclusion. Les écarts éventuels sont localisés pour faciliter les reprises.'],
    ['Combien coûte un contrôle visuel après désamiantage ?','Le devis dépend du nombre de zones, des étapes et déplacements, de la taille et de la configuration du chantier ainsi que des contraintes d’accès. Un phasage détaillé aide à chiffrer le nombre de visites.'],
    ['Intervenez-vous à Paris et dans les autres départements franciliens ?','Diag Hunter étudie les demandes à Paris, en Seine-et-Marne, dans les Yvelines, en Essonne, dans les Hauts-de-Seine, en Seine-Saint-Denis, dans le Val-de-Marne et dans le Val-d’Oise.']
  ]
}

services.splice(2, 0, [visualControl.slug, visualControl.name, visualControl.description, visualControl.documents, '◎'])

services.splice(3, 0, [roadSurvey.slug, roadSurvey.name, roadSurvey.description, roadSurvey.documents, '▧'])
