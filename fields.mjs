import { roadSurvey } from './enrobes.mjs'
import { visualControl } from './content.mjs'

export const missions = ['Amiante avant travaux', 'Amiante avant démolition', visualControl.name, roadSurvey.name, 'Plomb', 'Termites', 'À déterminer']
export const fields = [
  ['nom','Nom et prénom',120,true,'text','name'],
  ['societe','Société ou organisme',160,false,'text','organization'],
  ['email','Adresse e-mail',254,true,'email','email'],
  ['telephone','Téléphone',35,false,'tel','tel'],
  ['mission','Diagnostic demandé',80,true,'choices',missions],
  ['profil','Votre rôle',80,false,'select',['Particulier','Syndic','Bailleur','Maître d’ouvrage','Maître d’œuvre','Entreprise de travaux','Collectivité','Autre']],
  ['adresse','Adresse du chantier',180,true,'text'],
  ['postal','Code postal',5,true,'text'],
  ['ville','Commune',100,true,'text'],
  ['batiment','Type de site ou de bâtiment',80,false,'select',['Appartement','Maison','Copropriété','Bureaux ou commerce','Établissement recevant du public','Site industriel','Voirie','Parking extérieur','Autre']],
  ['annee','Année de construction estimée',4,false,'text'],
  ['surface','Surface concernée (m²)',10,false,'number'],
  ['occupation','État d’occupation',80,false,'select',['Occupé','Inoccupé','Partiellement occupé','À préciser']],
  ['date','Date prévisionnelle des travaux',10,false,'date'],
  ['programme','Travaux et zones concernés',4000,true,'textarea'],
  ['acces','Accès, contraintes et créneaux',1500,false,'textarea'],
  ['documents','Documents existants',3,true,'select',['Oui','Non']],
  ['visite','Visite préalable souhaitée',3,false,'checkbox'],
]
