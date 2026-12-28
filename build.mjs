import { registerTools, prices as publicPrices, names as publicNames } from './tools-pages.mjs'
import { cp, mkdir, rm, writeFile } from 'node:fs/promises'
import { fields } from './fields.mjs'
import { departments, services, questions, references, visualControl } from './content.mjs'
import { methods, steps } from './methodes.mjs'
import { gallery, listCExamples } from './galerie.mjs'
import { topics } from './assistant.mjs'
import { roadSurvey, roadSteps, roadQuestions } from './enrobes.mjs'

const domain = 'https://diaghunter.fr'
const contact = 'contact@diaghunter.fr'
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const quote = (mission, visit = false) => '/devis' + (mission ? '?mission=' + encodeURIComponent(mission) : visit ? '?visite=oui' : '')
const button = (text, href = '/devis', secondary = false) => '<a class="button' + (secondary ? ' secondary' : '') + '" href="' + href + '">' + text + ' <span aria-hidden="true">↗</span></a>'
const heading = (tag, title, intro) => '<div class="section-head"><p class="eyebrow">' + tag + '</p><h2>' + title + '</h2>' + (intro ? '<p>' + intro + '</p>' : '') + '</div>'
const renderFaq = entries => entries.map(([q,a]) => '<details><summary>' + q + '</summary><p>' + a + '</p></details>').join('')
const source = '<p class="small"><a href="https://www.inrs.fr/publications/juridique/focus-juridiques/focus-juridique-reperage-amiante-avant-travaux.html">Consulter les règles du repérage avant travaux sur l’INRS ↗</a></p>'
const logo = '<img src="/logo-diag-hunter-diagnostic-immobilier.webp" width="132" height="36" alt="Diag Hunter">'
const pages = new Map()
const page = (path,title,description,body,index = true) => pages.set(path,{title,description,body,index})
const intro = (eyebrow,title,description) => '<section class="page-intro"><div class="wrap"><a class="back" href="/">← Accueil</a><p class="eyebrow">' + eyebrow + '</p><h1>' + title + '</h1><p>' + description + '</p></div></section>'
const serviceCards = services.map(([slug,name,description,,icon]) => `<a class="service-card" href="/${slug}"><span class="icon" aria-hidden="true">${icon}</span><h3>${name}</h3><p>${description}</p><span class="card-link">Découvrir la prestation ↗</span></a>`).join('')
const areaCards = departments.map(([code,name,slug]) => `<a href="/ile-de-france/${slug}"><strong>${code}</strong><span>${name}</span><span class="arrow" aria-hidden="true">↗</span></a>`).join('')
const refCards = references.map(([name,url,mark]) => `<a href="${url}">${mark ? `<img class="reference-logo" src="/references/${mark}.webp" alt="" loading="lazy">` : ''}<span class="reference-name">${name}</span> <span class="arrow" aria-hidden="true">↗</span></a>`).join('')

page('/','Repérage amiante avant travaux et démolition en Île-de-France','Diag Hunter, spécialiste du repérage amiante avant travaux et démolition en Île-de-France. Rénovation, réhabilitation, curage et démolition partielle. Contrôle visuel après désamiantage, plomb et termites.',`
<section class="hero"><div class="wrap hero-grid">
  <div class="hero-copy"><p class="eyebrow"><span class="dot"></span> Diagnostic immobilier en Île-de-France</p><h1>Repérage amiante<br>avant <em>travaux</em><br>et démolition</h1>
  <p>Décrivez votre chantier et joignez vos plans à la demande de devis. Une visite préalable peut être organisée pour préciser le périmètre du devis.</p>
  <div class="actions">${button('Demander un devis')}</div></div>
  <figure><img src="/chantier-curage-plateau-bureaux-beton.webp" srcset="/chantier-curage-plateau-bureaux-beton-640.webp 640w, /chantier-curage-plateau-bureaux-beton.webp 1200w" sizes="(max-width: 710px) calc(100vw - 32px), (max-width: 1260px) 50vw, 600px" width="1200" height="800" fetchpriority="high" alt="Plateau de bureaux entièrement curé, avec les poteaux et les dalles en béton apparents"><figcaption>Interventions à Paris et dans les 8 départements franciliens</figcaption></figure>
</div></section>
<div class="quick"><div class="wrap"><span><b>✓</b> Demande sans compte</span><span><b>✓</b> Plans, CCTP et programme de travaux</span><span><b>✓</b> Visite préalable sur demande</span></div></div>
<section class="wrap section" id="prestations">${heading('Prestations','Quel diagnostic pour votre chantier ?','Pour vos travaux de rénovation, travaux de réhabilitation, travaux de curage ou travaux de démolition partielle. Prestations pour les particuliers et les professionnels du bâtiment.')}<div class="services">${serviceCards}</div><div class="actions method-link"><a href="/methodes-intervention">Comment se déroule un diagnostic ? ↗</a><a href="/assistant-diagnostic">Quel diagnostic pour mon projet ? ↗</a></div></section>
<section class="visit"><div class="wrap split"><div>${heading('Visite préalable','Un chantier complexe ? Rencontrons-nous sur place.','Un site occupé, plusieurs bâtiments ou des accès difficiles peuvent nécessiter une visite avant de chiffrer la mission.')}</div>${button('Demander une visite','/devis?visite=oui')}</div></section>
<section class="wrap section" id="secteurs">${heading('Île-de-France','Secteurs d’intervention','Basé à Fontenay-aux-Roses, j’interviens dans les huit départements franciliens.')}<div class="areas">${areaCards}</div></section>
<section class="reference"><div class="wrap section" id="references">${heading('Parcours professionnel','Références de missions passées','Organisations accompagnées au cours de missions de terrain ou de pilotage d’activité. <a href="/a-propos">Découvrir le parcours du fondateur ↗</a>')}<div class="reference-grid">${refCards}</div></div></section>
<section class="wrap section faq" id="questions">${heading('Préparer votre chantier','Questions fréquentes sur le repérage amiante','Périmètre, documents et accès au site avant la demande de devis.')}<div>${renderFaq(questions)}${source}<h3>Après le désamiantage</h3>${renderFaq(visualControl.questions.slice(0, 3))}<p class="method-link"><a href="/${visualControl.slug}">Toutes les questions sur le contrôle visuel ↗</a></p></div></section>
<section class="closing"><div class="wrap split"><h2>Parlons de votre chantier.</h2>${button('Demander un devis')}</div></section>`)

for (const [slug, name, summary, practical] of services) {
  if (slug === visualControl.slug || slug === roadSurvey.slug) continue
  page('/' + slug, name + ' en Île-de-France', summary,`
  ${intro('Prestations',name + ' en Île-de-France',summary)}
  <section class="wrap section body-copy"><h2>Préparer votre demande</h2><p>${practical}</p><p>Joignez les documents utiles et indiquez les contraintes du site. Une visite préalable peut être organisée pour préciser la mission.</p><div class="actions">${button('Demander un devis', quote(name))}${button('Demander une visite',quote(name) + '&amp;visite=oui',true)}</div><p class="method-link"><a href="/methodes-intervention#${slug}">Voir la méthode d’intervention pour cette prestation ↗</a></p></section>
  ${slug === 'amiante-avant-demolition' ? '<section class="wrap section body-copy related"><h2>Matériaux et ouvrages à repérer avant démolition</h2><p><a href="/amiante-liste-c">Consulter les exemples de la liste C de l’amiante ↗</a></p><p><a href="/photos-de-chantier">Voir les scènes de chantier en images ↗</a></p></section>' : ''}
  ${slug.startsWith('amiante') ? `<section class="wrap section faq">${heading('Repérage amiante','Questions fréquentes')}<div>${renderFaq(questions)}${source}</div></section>` : ''}
  <section class="reference"><div class="wrap section">${heading('Île-de-France','Secteurs d’intervention')}<div class="areas">${areaCards}</div></div></section>`)
}

const visualQuote = quote(visualControl.name)
const visualSources = visualControl.sources.map(([label, url]) => `<li><a href="${url}">${label} ↗</a></li>`).join('')
page('/' + visualControl.slug, 'Contrôle visuel après désamiantage à Paris et en Île-de-France', visualControl.description, `
  ${intro('Examen visuel des surfaces traitées', visualControl.name + ' en Île-de-France', visualControl.description)}
  <section class="wrap section body-copy">
    <h2>Programmer l’examen avant la restitution des locaux</h2>
    <p>Pour un chantier de rénovation, de réhabilitation ou de curage, prévoyez les créneaux d’examen avec l’entreprise de désamiantage et le maître d’ouvrage. Le contrôle porte sur les surfaces traitées et accessibles du périmètre prévu.</p>
    <div class="actions">${button('Demander un devis de contrôle visuel', visualQuote)}${button('Voir la méthode d’intervention', '/methodes-intervention#' + visualControl.slug, true)}</div>
    <h2>Examen visuel en deux étapes avec confinement</h2>
    <ol>
      <li><strong>Avant la dépose du confinement.</strong> Une fois les travaux et le nettoyage réalisés, l’opérateur examine les surfaces traitées accessibles et documente les écarts visibles.</li>
      <li><strong>Après la dépose du confinement.</strong> L’examen tient compte de l’état des surfaces et des parties rendues accessibles par la dépose, dans les limites du périmètre de la mission.</li>
    </ol>
    <h2>Compte rendu et éventuelles reprises</h2>
    <p>Le compte rendu précise l’étape réalisée, les zones contrôlées, les surfaces restées inaccessibles et la conclusion. En cas d’écart, il permet de localiser les reprises à prévoir. Les mesures d’empoussièrement et la décision de restitution suivent le cadre applicable au chantier.</p>
    <h2>Pièces utiles pour le devis</h2><p>${visualControl.documents}</p>
    <h2>Références réglementaires et méthodologiques</h2><ul>${visualSources}</ul><p class="method-link"><a href="/photos-de-chantier">Voir les scènes de désamiantage en images ↗</a></p>
  </section>
  <section class="reference"><div class="wrap section faq">${heading('Après désamiantage', 'Questions fréquentes sur le contrôle visuel')}<div>${renderFaq(visualControl.questions)}</div></div></section>
  <section class="wrap section">${heading('Île-de-France', 'Contrôle visuel à Paris et dans les huit départements franciliens')}<div class="areas">${areaCards}</div></section>
  <section class="closing"><div class="wrap split"><h2>Planifions votre contrôle visuel.</h2>${button('Demander un devis', visualQuote)}</div></section>`)

const roadQuote = quote(roadSurvey.name)
page('/' + roadSurvey.slug, 'Amiante et HAP dans les enrobés routiers en Île-de-France', roadSurvey.description, `
  ${intro('Carottage et analyses de chaussée', 'Recherche amiante et HAP dans les enrobés routiers', roadSurvey.description)}
  <section class="wrap section body-copy">
    <div class="method-overview">
      <div>
        <h2>Carottage de chaussée avant rabotage, fraisage ou démolition</h2>
        <p>Pour une route, une voirie privée, un parking ou une voie d’accès, les couches à caractériser dépendent des travaux prévus. La mission distingue la recherche d’amiante et la mesure des HAP, deux analyses dont les résultats ont des usages différents.</p>
        <p>${roadSurvey.documents}</p>
        <div class="actions">${button('Demander un devis enrobés', roadQuote)}${button('Voir la fiche méthode', '/methodes-intervention#' + roadSurvey.slug, true)}</div>
      </div>
      <figure><img src="${roadSurvey.image}" width="1200" height="800" data-protected-image draggable="false" alt="${roadSurvey.alt}"><figcaption>Illustration d’une carotte d’enrobé. L’aspect des couches ne permet pas de conclure à la présence d’amiante ou de HAP.</figcaption></figure>
    </div>
    <h2>Principes de prélèvement et de traçabilité</h2>
    <ol class="method-steps">${roadSteps.map(([title,text]) => `<li><strong>${title}</strong><p>${text}</p></li>`).join('')}</ol>
    <p>L’intervention est organisée avec les protections adaptées au site et à la circulation, notamment pour maîtriser les poussières et les effluents. Le choix du protocole revient à l’opérateur selon les risques et les conditions du chantier.</p>
    <h2>Cadre du repérage avant travaux sur voirie</h2>
    <p>L’arrêté du 4 juin 2024 encadre le repérage amiante avant travaux dans les infrastructures de transport et s’appuie sur la norme NF X 46-102. Les analyses de HAP complètent la caractérisation de l’enrobé selon le projet et les besoins de gestion des matériaux.</p>
    <ul>${roadSurvey.sources.map(([label,url]) => `<li><a href="${url}">${label} ↗</a></li>`).join('')}</ul>
  </section>
  <section class="reference"><div class="wrap section faq">${heading('Voirie et enrobés', 'Questions fréquentes sur l’amiante et les HAP')}<div>${renderFaq(roadQuestions)}</div></div></section>
  <section class="wrap section">${heading('Île-de-France', 'Recherche amiante et HAP à Paris et dans les huit départements franciliens')}<div class="areas">${areaCards}</div></section>
  <section class="closing"><div class="wrap split"><h2>Préparons votre intervention sur voirie.</h2>${button('Demander un devis', roadQuote)}</div></section>`)

for (const [code,name,slug,context] of departments) {
  page('/ile-de-france/' + slug,'Repérage amiante avant travaux et démolition | ' + name + ' (' + code + ')',
    'Amiante avant travaux et démolition, contrôle visuel après désamiantage, enrobés routiers, plomb et termites dans le département ' + name + '. Demandez un devis et transmettez les plans de votre chantier.',`
    ${intro('Île-de-France · ' + code,'Repérage amiante avant travaux et démolition — ' + name,context + '. Diag Hunter étudie votre demande à partir du programme de travaux et des accès au bâtiment.')}
    <section class="wrap section body-copy"><h2>Décrivez votre chantier dans le ${code}</h2><p>Renseignez la commune, le type de bâtiment, les locaux touchés et la date prévue de démarrage. Ajoutez vos plans ou votre CCTP si vous les avez.</p>${button('Demander un devis')}</section>
    <section class="reference"><div class="wrap section">${heading('Prestations','Diagnostics proposés')}<div class="services">${serviceCards}</div></div></section>`)
}

function renderField([name,label,limit,required,type,extra]) {
  const hint = required ? ' <span aria-hidden="true">*</span>' : ''
  const attributes = ' name="' + name + '" id="' + name + '"' + ' data-mail-label="' + escape(label) + '"' + (required ? ' required' : '')
  if (type === 'choices') return `<fieldset class="wide mission-options"><legend>${label}${hint}</legend><p class="small">Cochez les diagnostics à inclure dans votre demande.</p><div class="form-grid">${extra.map(value => `<label class="checkbox"><input type="checkbox" name="${name}" value="${escape(value)}"><span>${value}</span></label>`).join('')}</div></fieldset>`
  if (type === 'checkbox') return `<label class="checkbox wide"><input type="checkbox"${attributes} value="oui"><span><strong>Je souhaite une visite préalable</strong><small>Indiquez vos créneaux et les conditions d’accès ci-dessus.</small></span></label>`
  let control
  if (type === 'select') control = `<select${attributes}><option value="">Sélectionner</option>${extra.map(value => '<option>' + value + '</option>').join('')}</select>`
  else if (type === 'textarea') control = `<textarea${attributes} maxlength="${limit}" rows="4" placeholder="${name === 'programme' ? 'Ex. remplacement des sols au premier étage, démolition de deux cloisons…' : 'Ex. site occupé, accès sur rendez-vous…'}"></textarea>`
  else {
    let extraAttributes = extra ? ' autocomplete="' + extra + '"' : ''
    if (name === 'postal') extraAttributes += ' inputmode="numeric" pattern="[0-9]{5}"'
    if (type === 'number') extraAttributes += ' min="0" max="9999999" step="any"'
    if (name === 'annee') extraAttributes += ' inputmode="numeric" pattern="[0-9]{4}"'
    control = `<input type="${type}"${attributes} maxlength="${limit}"${extraAttributes}>`
  }
  const other = type === 'select' && extra.includes('Autre')
    ? `<div data-conditional="${name}" data-value="Autre" hidden><label><span>${name === 'profil' ? 'Précisez votre rôle ou profession' : 'Précisez le type de site ou de bâtiment'}</span><input name="${name}_autre" maxlength="160" data-mail-label="${name === 'profil' ? 'Précision sur le rôle' : 'Précision sur le bâtiment'}" data-required disabled></label></div>`
    : ''
  const reminder = name === 'documents' ? `<div data-conditional="documents" data-value="Oui" hidden><label class="checkbox"><input type="checkbox" name="documents_rappel" value="oui" data-mail-label="Rappel de joindre les documents confirmé" data-required disabled><span>Je n’oublie pas de joindre mes rapports, photos et autres éléments nécessaires au devis.</span></label></div>` : ''
  return `<div class="${type === 'textarea' || name === 'adresse' || name === 'documents' ? 'wide' : ''}"><label><span>${label}${hint}</span>${control}</label>${other}${reminder}</div>`
}
const group = (title, first, last) => `<fieldset><legend>${title}</legend><div class="form-grid">${fields.slice(first,last).map(renderField).join('')}</div></fieldset>`

page('/devis','Demande de devis diagnostic immobilier','Envoyez une demande de devis amiante, plomb ou termites avec vos documents. Demandez une visite préalable en Île-de-France.',`
${intro('Devis sans compte','Parlons de votre chantier','Décrivez votre mission. Vous pourrez joindre vos documents dans votre messagerie. Les champs marqués d’un astérisque sont obligatoires.')}
<section class="wrap section quote-layout"><form id="quote" method="post">
  ${group('Vos coordonnées',0,4)}${group('Votre bâtiment et la mission',4,14)}${group('Travaux et contraintes',14,16)}${group('Documents et visite',16,18)}
  <p><strong>Important.</strong> Joignez tous les documents disponibles, notamment vos plans, CCTP, programmes de travaux, rapports et photos, dans votre messagerie avant d’envoyer la demande.</p>
  <p class="small">Diag Hunter utilise vos coordonnées et documents pour étudier votre demande, répondre et organiser une visite si nécessaire. <a href="/confidentialite">Traitement des données et exercice de vos droits</a>.</p>
  <button class="button" type="submit" disabled>Ouvrir ma messagerie <span aria-hidden="true">↗</span></button>
  <noscript><p>Activez JavaScript pour préparer votre demande de devis.</p></noscript>
  <p id="status" role="status" aria-live="polite"></p>
  <div id="mail-copy" hidden><label>Texte à copier dans votre e-mail<textarea id="mail-text" rows="8" readonly></textarea></label><button class="button secondary" type="button" id="copy-quote">Copier le texte</button><p class="small" id="copy-status" role="status"></p></div>
</form></section>`)

page('/confidentialite','Politique de confidentialité et RGPD','Gestion des données du formulaire de devis Diag Hunter et exercice de vos droits.',`
${intro('Données personnelles','Politique de confidentialité','Comment Diag Hunter traite les informations que vous transmettez pour votre demande.')}
<section class="wrap section body-copy"><h2>Responsable et finalités</h2><p>Diag Hunter, représentée par Sylvain Poully, reçoit les demandes transmises via ce site. Les données servent à répondre, à préparer un devis et, le cas échéant, à organiser une visite. Le traitement repose sur les mesures précontractuelles demandées par le visiteur ou, pour le suivi des échanges avec les interlocuteurs d’une organisation, sur l’intérêt légitime de Diag Hunter.</p><h2>Données et destinataires</h2><p>Le formulaire prépare votre message dans votre navigateur. Vous envoyez ensuite vos coordonnées, les informations du chantier et vos éventuelles pièces jointes depuis votre propre messagerie à ${contact}. Vercel héberge le site. La boîte de réception est hébergée par IONOS. L’accès aux dossiers est réservé aux personnes habilitées à traiter la demande et aux prestataires nécessaires à son acheminement.</p><h2 id="conversation">Questions à l’assistant</h2><p>Lorsque l’assistant IA est disponible, votre question et les derniers échanges sont transmis via Vercel à la passerelle Diag Hunter, puis au modèle Ollama local pour produire une réponse. Le site ne conserve pas d’historique de conversation. Évitez de communiquer vos coordonnées ou des informations confidentielles. Les réponses aux sujets prédéfinis sont affichées directement dans votre navigateur.</p><h2>Conservation</h2><p>Les demandes sans suite sont conservées jusqu’à 12 mois après le dernier échange. En cas de mission confiée, les documents de la prestation sont conservés selon les besoins du dossier et les obligations légales applicables.</p><h2>Vos droits</h2><p>Selon les conditions prévues par le RGPD, vous pouvez demander l’accès à vos données, leur rectification, leur effacement, la limitation du traitement, leur portabilité et vous opposer aux traitements fondés sur l’intérêt légitime. Écrivez à <a href="mailto:${contact}">${contact}</a>. Vous pouvez également saisir la <a href="https://www.cnil.fr/fr/plaintes">CNIL</a>.</p></section>`,false)

page('/cookies','Cookies','Informations sur les cookies et les traceurs de Diag Hunter.',`
${intro('Confidentialité','Cookies et traceurs','La navigation et l’envoi d’une demande sont accessibles sans compte.')}
<section class="wrap section body-copy"><h2>Traceurs utilisés</h2><p>Cette version du site ne dépose aucun cookie applicatif et ne charge aucun outil publicitaire ou de mesure d’audience. Aucun réglage de consentement n’est requis pour utiliser le formulaire.</p><p>Les sites externes accessibles depuis nos liens appliquent leurs propres politiques.</p><a href="/confidentialite">Politique de confidentialité ↗</a></section>`,false)

page('/mentions-legales','Mentions légales','Édition, hébergement et contact Diag Hunter.',`
${intro('Diag Hunter','Mentions légales','Informations sur l’édition de diaghunter.fr.')}
<section class="wrap section body-copy"><h2>Éditeur</h2><p>Diag Hunter · Sylvain Poully · Fontenay-aux-Roses (92260)<br><a href="mailto:${contact}">${contact}</a></p><h2>Hébergement</h2><p>Vercel Inc. · <a href="https://vercel.com/contact">Contacter l’hébergeur ↗</a></p></section>`,false)

const methodImages = {
  'amiante-avant-travaux':['/chantier-curage-plateau-bureaux-beton.webp','Plateau tertiaire curé, poteaux et dalles visibles'],
  'amiante-avant-demolition':['/chantier-demolition-partielle-pelleteuse.webp','Pelleteuse sur un chantier de démolition partielle'],
  [visualControl.slug]:['/chantiers/local-technique-apres-desamiantage.webp','Surfaces apparentes dans un local technique après travaux'],
  [roadSurvey.slug]:[roadSurvey.image,roadSurvey.alt],
  plomb:['/chantiers/revetement-peint-menuiserie-ancienne.webp','Ancienne menuiserie avec plusieurs couches de peinture visibles'],
  termites:['/chantiers/poutre-bois-local-ancien.webp','Poutre en bois accessible dans un local ancien']
}

const methodNav = methods.map(({id,title}) => `<a href="#${id}">${title}</a>`).join('')
const methodCards = methods.map(({id,title,context,scope,method,report,source:[label,url]}) => `
  <article class="method-card" id="${id}">
    <img class="method-photo" src="${methodImages[id][0]}" width="1200" height="800" loading="lazy" decoding="async" draggable="false" data-protected-image alt="${escape(methodImages[id][1])}"><h3>${title}</h3><p class="method-context">${context}</p>
    <dl><dt>Périmètre</dt><dd>${scope}</dd>
    <dt>Sur le terrain</dt><dd>${method}</dd>
    <dt>Dans le rapport</dt><dd>${report}</dd></dl>
    <p class="small"><a href="${url}">${label} ↗</a></p>
  </article>`).join('')

page('/methodes-intervention','Méthodes d’intervention en diagnostic immobilier',
  'Découvrez comment Diag Hunter prépare et réalise les repérages amiante avant travaux et démolition, la recherche d’amiante et de HAP sur voirie et les diagnostics plomb et termites en Île-de-France.',`
  ${intro('Diag Hunter','Méthodes d’intervention','Du programme de travaux au rapport, découvrez comment se déroule votre diagnostic et ce que vous recevrez à l’issue de la mission.')}
  <section class="wrap section method-page" aria-labelledby="deroulement">
    <div class="method-overview">
      <div><h2 id="deroulement">Du dossier au rapport</h2><ol class="method-steps">${steps.map(([title,text]) => `<li><strong>${title}</strong><p>${text}</p></li>`).join('')}</ol></div>
      <figure><img data-protected-image draggable="false" loading="lazy" src="/chantier-demolition-partielle-pelleteuse.webp" width="1200" height="800" alt="Pelleteuse devant une partie de bâtiment en cours de démolition"><figcaption>Illustration d’un chantier de démolition partielle</figcaption></figure>
    </div>
    <h2 id="fiches">Les fiches par diagnostic</h2>
    <nav class="method-nav" aria-label="Fiches par diagnostic">${methodNav}</nav>
    <p class="small">Les photos illustrent des situations de chantier. La présence d’amiante, de HAP ou de plomb se détermine par les investigations et analyses adaptées.</p><div class="method-cards">${methodCards}</div><h2 class="sampling-title">Les principes d’un prélèvement</h2><p>Le programme de travaux guide le choix des points et des couches à examiner. Chaque prélèvement est localisé et identifié, puis son parcours jusqu’au laboratoire est tracé. Le rapport rattache les résultats aux ouvrages, aux couches ou aux zones examinées et note les limites de l’intervention.</p><p><a href="/${roadSurvey.slug}">Voir l’application au carottage des enrobés routiers ↗</a></p><p class="method-link"><a href="/photos-de-chantier">Voir des exemples de chantiers en images ↗</a></p>
    <div class="method-quote"><h2>Préparer votre demande</h2><p>Joignez, si vous les avez, vos plans, CCTP, programme de travaux, anciens rapports et photos. Précisez les accès et les dates souhaitées pour le chantier.</p>${button('Demander un devis')}</div>
  </section>`)

const galleryCards = gallery.map(([id, category, title, caption, alt], index) => `
  <figure class="gallery-card">
    <img src="/chantiers/${id}.webp" width="1200" height="800" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async" alt="${escape(alt)}" data-protected-image draggable="false">
    <figcaption><p class="eyebrow">${category}</p><h2>${title}</h2><p>${caption}</p><button class="gallery-expand" type="button" aria-label="Agrandir : ${title}" hidden>Agrandir l’image ↗</button></figcaption>
  </figure>`).join('')

page('/photos-de-chantier','Photos de chantier : désamiantage, rénovation et déconstruction',
  'Dix scènes illustrées de désamiantage, curage, rénovation, réhabilitation, construction et déconstruction pour comprendre les contextes du diagnostic immobilier.',`
  ${intro('Galerie de chantier','Chantiers en images','Du local technique au gros œuvre, dix scènes montrent les configurations que l’on peut rencontrer lors de travaux sur un bâtiment.')}
  <section class="wrap section gallery-page">
    <p class="gallery-note">Les visuels sont des illustrations générées de situations de chantier. Les <a href="/#references">références professionnelles</a> sont présentées sur l’accueil.</p>
    <div class="gallery-grid">${galleryCards}</div>
    <p class="method-link"><a href="/methodes-intervention">Découvrir les méthodes d’intervention ↗</a> · <a href="/amiante-liste-c">Comprendre la liste C de l’amiante ↗</a></p>
  </section>
  <dialog class="gallery-dialog" aria-label="Image de chantier agrandie"><button type="button" class="button">Fermer</button><img alt="" data-protected-image draggable="false"><p></p></dialog>`)

const listCRows = listCExamples.map(([site, component, context]) => `<tr><th scope="row">${site}</th><td>${component}</td><td>${context}</td></tr>`).join('')
const listCQuestions = [
  ['Que couvre la liste C de l’amiante ?','L’annexe 13-9 du Code de la santé publique décrit les composants à examiner pour le repérage avant démolition. Elle couvre notamment des couches de revêtements, des ouvrages masqués, les ascenseurs et certains équipements.'],
  ['Les listes A, B et C contiennent-elles les mêmes matériaux ?','Leurs périmètres se recoupent. La liste C cite certains composants ou emplacements que les listes A et B ne détaillent pas sous les mêmes rubriques. Par exemple, la liste C précise les colles de carrelage mural et les revêtements bitumineux des fondations.'],
  ['Peut-on reconnaître un matériau amianté sur une photo ?','Une photo peut aider à décrire ou localiser un composant. Elle ne permet pas d’établir qu’il contient de l’amiante. La conclusion repose sur le repérage et, lorsque nécessaire, sur une analyse en laboratoire.'],
  ['Un DTA suffit-il pour préparer une démolition ?','Le DTA fait partie des documents utiles. Le repérage avant démolition est défini en fonction du périmètre de l’opération et peut couvrir des composants et couches supplémentaires.']
]
page('/amiante-liste-c','Liste C amiante : exemples de matériaux et repérage avant démolition',
  'Comprendre la liste C de l’amiante et ses exemples : colles de carrelage, fondations, étanchéité, joints, ascenseurs et équipements industriels.',`
  ${intro('Repérage avant démolition','Liste C de l’amiante','La liste C est le programme réglementaire de repérage de l’amiante avant démolition dans les immeubles bâtis. Elle décrit des composants à examiner et les parties à vérifier ou à sonder.')}
  <section class="wrap section body-copy">
    <h2>Exemples de composants cités dans la liste C</h2>
    <p>Les exemples ci-dessous montrent des composants ou des emplacements détaillés par la liste C. Certaines familles de matériaux se retrouvent aussi dans les listes A ou B. La présence d’amiante s’établit au cas par cas.</p>
    <div class="list-c-table" tabindex="0" role="region" aria-label="Exemples de la liste C"><table><caption>Exemples tirés de l’annexe 13-9 du Code de la santé publique</caption><thead><tr><th scope="col">Ouvrage</th><th scope="col">Composants à examiner</th><th scope="col">Contexte de repérage</th></tr></thead><tbody>${listCRows}</tbody></table></div>
    <p class="small"><a href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000024141044">Légifrance · Annexe 13-9 ↗</a> · <a href="https://www.inrs.fr/risques/amiante/faq-amiante.html">INRS · Questions fréquentes sur l’amiante ↗</a></p>
  </section>
  <section class="wrap section faq">${heading('Avant démolition','Questions sur la liste C')}<div>${renderFaq(listCQuestions)}</div></section>
  <section class="closing"><div class="wrap split"><h2>Vous préparez une démolition ?</h2>${button('Demander un devis', quote('Amiante avant démolition'))}</div></section>`)

const topicButtons = topics.map(([id,label]) => `<button class="button secondary" type="button" data-topic-button="orientation-${id}" hidden>${label}</button>`).join('')
const topicCards = topics.map(([id,label,keywords,answer,url]) => `<article class="method-card" id="orientation-${id}" data-orientation-topic="${escape(keywords)}"><h3>${label}</h3><p>${answer}</p><a href="${url}">Voir la page ${label.toLowerCase()} ↗</a></article>`).join('')
const chatInterface = `
  <p class="small">Évitez les informations confidentielles. <a href="/confidentialite#conversation">Traitement des questions</a>.</p>
  <div id="orientation-thread" role="log" aria-label="Conversation" aria-live="polite"></div>
  <p id="conversation-status" class="small" role="status"></p>
  <form id="orientation-form" method="post" hidden><label>Votre question<input name="question" type="text" maxlength="480" required placeholder="Ex. Quel contrôle après désamiantage ?"></label><button class="button" type="submit">Poser la question</button></form>
  <div class="actions orientation-topics">${topicButtons}</div>`

const chatOverlay = `<details class="chat-overlay orientation"><summary>Poser une question</summary>
  <section class="chat-panel" aria-label="Assistant Diag Hunter">
    <div class="chat-panel-header"><strong>Assistant Diag Hunter</strong><button type="button" data-chat-close aria-label="Fermer la conversation" hidden>×</button></div>
    ${chatInterface}
    <template id="chat-topic-data">${topicCards}</template>
    <a class="small" href="/assistant-diagnostic">Ouvrir en pleine page ↗</a>
  </section></details>`

page('/assistant-diagnostic','Quel diagnostic immobilier pour votre chantier ?',
  'Trouvez la prestation Diag Hunter adaptée à votre chantier et les pièces à fournir pour votre devis en Île-de-France.',`
  ${intro('Diag Hunter','Quel diagnostic pour votre chantier ?','Posez une question courte pour vous orienter vers une prestation ou savoir quoi préparer pour votre devis.')}
  <section class="wrap section orientation" aria-label="Assistant d’orientation">
    ${chatInterface}
    <h2>Questions par sujet</h2><div class="method-cards">${topicCards}</div>
  </section>`)

registerTools(page,intro,button)
const primaryLinks = [
  ['/diagnostics-immobiliers','Diagnostics'],
  ['/simulateur-diagnostics','Simulateur'],
  ['/blog','Blog'],
  ['/#prestations','Prestations'],
  ['/#secteurs','Secteurs'],
  ['/photos-de-chantier','Chantiers'],
  ['/#references','Références'],
  ['/methodes-intervention','Méthodes d’intervention'],
  ['/#questions','FAQ'],
  ['/a-propos','À propos']
].map(([href,label]) => `<a href="${href}">${label}</a>`).join('')

const founder = 'Sylvain Poully'
page('/a-propos', founder + ' · Fondateur de Diag Hunter',
  'Découvrez le parcours de Sylvain Poully, fondateur de Diag Hunter à Fontenay-aux-Roses. Plus de vingt ans dans le diagnostic immobilier et industriel, avec une spécialisation en amiante.',`
  ${intro('Fondateur de Diag Hunter', founder, 'Plus de vingt ans dans le diagnostic immobilier et industriel, des interventions de terrain à l’encadrement technique et à la formation.')}
  <section class="wrap section body-copy about-page">
    <h2>Du terrain à la direction technique</h2>
    <p>J’ai commencé par les prélèvements de polluants dans le bâtiment, puis je me suis spécialisé dans l’amiante avant travaux et avant démolition. J’ai ensuite encadré des équipes de diagnostiqueurs, dirigé des agences et piloté un pôle amiante industriel. J’y ai appris à coordonner les accès, les intervenants et les délais tout en gardant une attention particulière au périmètre de la mission.</p>
    <h2>Ce que je fais avec Diag Hunter</h2>
    <p>J’ai fondé Diag Hunter en 2022. Depuis Fontenay-aux-Roses, j’accompagne des particuliers et des professionnels en Île-de-France. Mon activité comprend l’appui technique aux projets amiante et la formation des diagnostiqueurs. Mes missions d’examinateur en certification et d’évaluateur technique complètent cette pratique du terrain.</p>
    <h2>Ce que je veux développer</h2>
    <p>Je souhaite donner davantage de place aux interventions sur site et au suivi opérationnel des dossiers. Pour chaque projet, je veux que le client sache ce qui sera examiné, quelles contraintes peuvent modifier le périmètre et comment lire les résultats avant de poursuivre ses travaux.</p>
    <h2>Parlons de votre projet</h2>
    <p>Indiquez les zones concernées, les travaux envisagés et vos contraintes d’accès. Vous pouvez joindre vos plans ou rapports à votre demande et demander une visite préalable si le périmètre doit être précisé.</p>
    <div class="actions">${button('Demander un devis')}${button('Consulter les méthodes d’intervention', '/methodes-intervention', true)}</div>
  </section>`)

page('/404','Page introuvable','Retrouvez les prestations Diag Hunter.', intro('Erreur 404','Page introuvable','Retrouvez les diagnostics ou accédez directement à la demande de devis.') + '<div class="wrap section">' + button('Demander un devis') + '</div>',false)

function layout(path, {title,description,body,index}) {
  const canonical = domain + path
  const fullTitle = title + ' | Diag Hunter'
  const images = {
    '/photos-de-chantier':'/chantiers/couloir-zone-confinee-desamiantage.webp',
    '/methodes-intervention':'/chantier-demolition-partielle-pelleteuse.webp',
    '/amiante-avant-demolition':'/chantier-demolition-partielle-pelleteuse.webp',
    ['/'+roadSurvey.slug]:roadSurvey.image,
    ['/'+visualControl.slug]:'/chantiers/local-technique-apres-desamiantage.webp'
  }
  const imagePath = images[path] ?? '/chantier-curage-plateau-bureaux-beton.webp'
  const areaServed = departments.map(([,name]) => ({'@type':'AdministrativeArea',name}))
  const provider = {'@context':'https://schema.org','@type':'ProfessionalService',name:'Diag Hunter',url:domain,image:domain+'/chantier-curage-plateau-bureaux-beton.webp',areaServed}
  const gallerySchema = {
    '@context':'https://schema.org','@type':'ImageGallery',name:title,description,url:canonical,
    image:gallery.map(([id,,,caption]) => ({'@type':'ImageObject',contentUrl:domain+'/chantiers/'+id+'.webp',caption}))
  }
  const service = services.find(([slug]) => path === '/' + slug)
  const profile = {'@context':'https://schema.org','@type':'ProfilePage',url:canonical,
    mainEntity:{'@type':'Person',name:founder,jobTitle:'Fondateur de Diag Hunter',worksFor:{'@type':'Organization',name:provider.name,url:domain}}}
  const schema = path === '/' ? provider : path === '/a-propos' ? profile : path === '/photos-de-chantier' ? gallerySchema : service
    ? {'@context':'https://schema.org','@type':'Service',name:service[1],description,url:canonical,image:domain+imagePath,provider:{'@type':'ProfessionalService',name:provider.name,url:domain},areaServed}
    : null
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8">${path === '/' ? '<meta name="google-site-verification" content="Ot00xR8vF5MJMZpDrMULjEz5ZUUiExWh0vZZzjA0Dsc">' : ''}${path === '/' ? '<meta name="business-profile-verification" content="BF7aXGdccyAGPIDOHsAVdJpTCfkvqGWsy4PBH7zjif0">' : ''}<meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(fullTitle)}</title><meta name="description" content="${escape(description)}"><meta name="robots" content="${index ? 'index,follow,max-image-preview:large' : 'noindex,follow'}"><link rel="canonical" href="${canonical}"><link rel="icon" href="/icone-diag-hunter.png"><meta property="og:type" content="website"><meta property="og:locale" content="fr_FR"><meta property="og:title" content="${escape(fullTitle)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${domain}${imagePath}"><link rel="stylesheet" href="/style.css">${schema ? '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>' : ''}${path === '/devis' ? '<script defer src="/form.js"></script>' : ''}${['/methodes-intervention','/photos-de-chantier','/' + roadSurvey.slug].includes(path) ? '<script defer src="/methodes.js"></script>' : ''}${path === '/photos-de-chantier' ? '<script defer src="/galerie.js"></script>' : ''}<script defer src="/assistant.js"></script><script defer src="/tools-data.js"></script><script defer src="/tools.js"></script></head>
  <body><a class="skip" href="#contenu">Aller au contenu</a><header><div class="wrap header-inner"><a class="brand" href="/">${logo}<span>DIAGNOSTIC IMMOBILIER</span></a><nav class="desktop-nav" aria-label="Navigation principale">${primaryLinks}</nav><details class="mobile-menu"><summary>Menu</summary><nav aria-label="Navigation principale">${primaryLinks}</nav></details>${button('Demander un devis')}</div></header>
  <main id="contenu">${body}</main>${path === '/assistant-diagnostic' ? '' : chatOverlay}<footer><div class="wrap footer-grid"><div><a href="/" class="footer-brand">${logo}</a><p>Diagnostic immobilier en Île-de-France<br>Fontenay-aux-Roses (92)</p></div><div><h2>Diag Hunter</h2><a href="/a-propos">À propos</a><a href="/#prestations">Prestations</a><a href="/methodes-intervention">Méthodes d’intervention</a><a href="/photos-de-chantier">Photos de chantier</a><a href="/amiante-liste-c">Amiante · Liste C</a><a href="/assistant-diagnostic">Aide au choix du diagnostic</a><a href="/#secteurs">Île-de-France</a><a href="/devis">Demande de devis</a></div><div><h2>Informations</h2><a href="/mentions-legales">Mentions légales</a><a href="/confidentialite">Confidentialité et RGPD</a><a href="/cookies">Cookies</a></div><div><strong>Nos autres activités</strong><a href="https://diaghunter.com/fr/formation-diagnostiqueur">Formation pour devenir diagnostiqueur immobilier</a><a href="https://xn--travaux-rnovation-entretien-joc.fr/">Expertise Travaux – rénovation et devis</a><a href="https://orizeon.fr/">ORIZEON – formation de formateurs</a></div></div></footer></body></html>`
}
await rm('dist',{recursive:true,force:true})
await cp('public','dist',{recursive:true})
await writeFile('dist/tools-data.js','const DH_DATA = '+JSON.stringify({prices:publicPrices,names:publicNames})+';')
for (const [path,data] of pages) {
  const filename = path === '/' ? 'dist/index.html' : 'dist' + path + '.html'
  await mkdir(filename.substring(0,filename.lastIndexOf('/')),{recursive:true})
  await writeFile(filename,layout(path,data))
}
await writeFile('dist/llms.txt','# Diag Hunter\n\n' + [...pages].filter(([,p])=>p.index).map(([path,p])=>'- ['+p.title+']('+domain+path+')').join('\n'))
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: ' + domain + '/sitemap.xml\n')
const sitemap = [...pages].filter(([,data]) => data.index).map(([path,data]) => {
  const relevantImages = new Set([...data.body.matchAll(/<img\b[^>]*?\ssrc="([^"]*)"[^>]*>/g)]
    .map(([,src]) => src).filter(src => src.startsWith('/chantier') || src.startsWith('/chantiers/')))
  const imageEntries = [...relevantImages].map(src => '<image:image><image:loc>' + escape(domain + src) + '</image:loc></image:image>').join('')
  return '<url><loc>' + escape(domain + path) + '</loc>' + imageEntries + '</url>'
}).join('')
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' + sitemap + '</urlset>')
