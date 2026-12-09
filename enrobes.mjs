export const roadSurvey = {
  slug: 'amiante-hap-enrobes-routiers',
  name: 'Recherche amiante et HAP dans les enrobés routiers',
  description: 'Recherche d’amiante et analyses HAP dans les enrobés routiers en Île-de-France. Carottages et analyses par couche selon le programme de rabotage, de fraisage ou de démolition de la chaussée.',
  documents: 'Transmettez le plan d’emprise, les longueurs ou surfaces concernées, la profondeur des travaux par secteur, les analyses antérieures et les contraintes de circulation.',
  image: '/chantier-carotte-enrobe-routier-couches.webp',
  alt: 'Carotte d’enrobé routier illustrant les différentes couches d’une chaussée',
  sources: [
    ['Légifrance · Arrêté du 4 juin 2024 sur le repérage avant travaux dans les infrastructures', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049834826'],
    ['INRS · Bitume et enrobés routiers', 'https://www.inrs.fr/risques/bitume/faq']
  ]
}

export const roadSteps = [
  ['Définir l’emprise et la profondeur','Le plan des travaux, le type d’intervention et la profondeur par tronçon délimitent la recherche. Les réfections, tranchées et changements de revêtement orientent le découpage en zones comparables.'],
  ['Choisir des points représentatifs','L’opérateur fixe l’implantation en fonction des différentes zones et de l’historique disponible. Les conditions d’accès, de balisage et de circulation sont convenues en amont.'],
  ['Documenter le carottage et les couches','Lorsque des carottages sont nécessaires, la profondeur est adaptée au programme et aux interfaces à caractériser. Chaque point est repéré et les couches sont décrites dans leur ordre, depuis la surface. Les échantillons sont identifiés, conditionnés et tracés jusqu’au laboratoire.'],
  ['Analyser et restituer par zone et par couche','Selon la mission, le laboratoire recherche l’amiante et quantifie les hydrocarbures aromatiques polycycliques (HAP). Le rapport relie les résultats aux points et couches analysés, précise les profondeurs et indique les limites du repérage.']
]

export const roadQuestions = [
  ['Pourquoi rechercher l’amiante et les HAP avant de raboter une chaussée ?','La caractérisation des couches concernées contribue à préparer la prévention du chantier et à orienter la gestion des matériaux déposés. L’amiante et les HAP sont recherchés par des analyses distinctes.'],
  ['Que veut dire HAP dans un enrobé routier ?','Ce sigle désigne les hydrocarbures aromatiques polycycliques. Leur teneur peut notamment être utile pour examiner les possibilités de valorisation ou les filières de gestion des matériaux.'],
  ['Une seule carotte suffit-elle pour une rue ou un parking ?','Le nombre de points dépend de l’emprise, des zones comparables, des reprises de chaussée et des profondeurs de travaux. Une analyse décrit les échantillons et le périmètre auquel la stratégie permet de les rattacher.'],
  ['Faut-il séparer les couches pour l’analyse ?','La stratégie tient compte des couches concernées par les travaux. L’identification et la traçabilité par couche évitent de confondre une réfection récente avec un enrobé plus ancien situé dessous.'],
  ['Un ancien rapport peut-il servir pour de nouveaux travaux ?','Il peut être étudié si ses points, ses couches et son périmètre correspondent au nouveau projet. Des compléments peuvent être nécessaires si les travaux s’étendent à une autre zone, une autre profondeur ou des couches insuffisamment documentées.'],
  ['Quels documents fournir pour un devis de carottage routier ?', roadSurvey.documents],
  ['Combien coûte une recherche amiante et HAP sur voirie ?','Le devis dépend notamment du nombre de points et de couches à analyser, des contraintes d’accès et de circulation, des déplacements et des analyses demandées.'],
  ['Intervenez-vous sur une voirie privée ou un parking en Île-de-France ?','Décrivez le site, la commune et les travaux prévus. La demande peut concerner une chaussée, un parking extérieur, une voie d’accès ou une plateforme revêtue.']
]
