import { roadSurvey } from './enrobes.mjs'

export const topics = [
  ['avant-travaux','Amiante avant travaux','travaux rénovation rénover réhabilitation curage sol cloisons dta rat raat','Pour cadrer un repérage avant travaux, indiquez ce qui sera déposé ou modifié et les zones concernées. Préparez le programme de travaux, les plans et les rapports existants.','/amiante-avant-travaux'],
  ['demolition','Amiante avant démolition','démolition démolir déconstruction partielle liste c','Précisez le périmètre de la démolition, les parties conservées et les accès. Le guide de la liste C donne des exemples d’ouvrages examinés avant démolition.','/amiante-liste-c'],
  ['controle','Contrôle après désamiantage','désamiantage examen visuel restitution empoussièrement confinement résidus étape','Indiquez les zones traitées, le nombre d’étapes et la date prévue de dépose du confinement. Le contrôle visuel porte sur les surfaces et s’articule avec les éventuelles mesures d’air.','/controle-visuel-apres-desamiantage'],
  ['enrobes','Amiante et HAP sur voirie','enrobe enrobes voirie route routier chaussée hap carottage rabotage fraisage parking','Pour la recherche d’amiante et de HAP dans des enrobés, indiquez l’emprise, la profondeur des travaux et les contraintes de circulation. Transmettez les plans et les analyses existantes.', '/' + roadSurvey.slug],
  ['plomb','Diagnostic plomb','plomb peinture crep revêtement','Précisez si votre demande concerne des travaux sur des revêtements ou un CREP pour une vente ou une location.','/plomb'],
  ['termites','Diagnostic termites','termites termite insecte bois xylophage','Indiquez la commune, le motif de votre demande et les parties du bien auxquelles le diagnostiqueur pourra accéder.','/termites'],
  ['devis','Pièces et demande de devis','devis prix coût tarif délai pièces document documents plan plans cctp visite rendez-vous','Pour étudier le devis, joignez les plans, le programme de travaux ou le CCTP, les anciens rapports et les photos disponibles. Vous pouvez demander une visite préalable et préciser vos contraintes d’accès.','/devis'],
]
