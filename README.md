# Diag Hunter France

Site de Sylvain Poully pour les demandes de repérage amiante avant travaux ou démolition, de plomb et de termites en Île-de-France.

## Aperçu sur votre ordinateur

Installer Node.js 22 ou supérieur. Dans le dossier du projet, lancer `npm run dev` puis ouvrir http://localhost:3000. Le site et l’API locale démarrent ensemble. Aucune dépendance npm n’est nécessaire.

## GitHub Desktop et Vercel

1. Dans GitHub Desktop, choisir **File → Clone repository**, puis sélectionner `jwdprod-del/diag` ou indiquer `https://github.com/jwdprod-del/diag.git`.
2. Dans Vercel, importer le dépôt en tant que nouveau projet. La configuration incluse construit le site dans `dist` et expose la fonction Node `/api/devis`. Ne pas configurer le projet comme un export statique qui omet les fonctions.
3. Vérifier `diaghunter.fr` comme domaine d’envoi dans Resend. Renseigner les deux variables d’environnement `RESEND_API_KEY` et `QUOTE_FROM` dans Vercel. L’adresse expéditrice doit utiliser le domaine validé. La fonction adresse les demandes à `contact@diaghunter.fr` et règle la réponse sur l’e-mail du demandeur. Ne pas stocker la clé dans Git.
4. Mettre à jour les mentions légales avec la raison sociale, la forme, le siège, les identifiants d’immatriculation et les coordonnées complètes de l’hébergeur, ainsi que les informations professionnelles applicables. Confirmer la durée opérationnelle de conservation proposée de 12 mois, les durées des prestataires et les garanties concernant les éventuels transferts hors EEE dans la politique de confidentialité. Confirmer la référence historique entendue comme « Fage Areva » et le contexte d’utilisation des logos.
5. Sur le premier déploiement, vérifier les URL, la remise réelle d’un e-mail de test et l’ouverture de sa pièce jointe. Rattacher ensuite `diaghunter.fr` dans Vercel et reporter les enregistrements web indiqués par Vercel chez le gestionnaire DNS. Conserver les enregistrements de messagerie (MX, SPF, DKIM et DMARC). Vérifier que la boîte `contact@diaghunter.fr` reçoit les messages.
6. Ajouter le domaine à Google Search Console et soumettre `https://diaghunter.fr/sitemap.xml` après mise en ligne.

## Formulaire

Jusqu’à 5 fichiers (PDF, JPG, PNG), pour 4 Mo cumulés. Au-delà, le site propose de convenir d’un autre mode de transmission par e-mail. Le site ne garde pas les dossiers dans une base de données. Le bouton affiche le résultat retourné par la fonction, qui vérifie les champs et les fichiers avant transmission à Resend. Le site n’intègre aucun traceur optionnel.

## Sources éditoriales et techniques

- [INRS — Repérage amiante avant travaux](https://www.inrs.fr/publications/juridique/focus-juridiques/focus-juridique-reperage-amiante-avant-travaux.html)
- [CNIL — Mentions d’information](https://www.cnil.fr/fr/passer-laction/rgpd-exemples-de-mentions-dinformation)
- [CNIL — Cookies](https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi)
- [Vercel — Fonctions](https://vercel.com/docs/functions)
- [Google Search Central — Guide SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

Les logos CDC Habitat, Legendre et VINCI Construction proviennent de leurs sites institutionnels. Les visuels RATP, Bouygues Construction et DGA proviennent des fichiers d’identité correspondants sur Wikimedia Commons. Le logo SNCF est repris de l’étude de cas MySmartJourney consacrée à la SNCF. Les liens visibles mènent aux sites institutionnels. L’image de chantier est une illustration créée pour le site.
