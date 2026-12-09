# Diag Hunter France

Site de Sylvain Poully pour les demandes de repérage amiante avant travaux ou démolition, de plomb et de termites en Île-de-France.

## Aperçu sur votre ordinateur

Installer Node.js 22 ou supérieur. Dans le dossier du projet, lancer `npm run dev` puis ouvrir http://localhost:3000. Le serveur local affiche le site statique. Aucune dépendance npm n’est nécessaire.

## GitHub Desktop et Vercel

1. Dans GitHub Desktop, choisir **File → Clone repository**, puis sélectionner `jwdprod-del/diag` ou indiquer `https://github.com/jwdprod-del/diag.git`.
2. Dans Vercel, importer le dépôt en tant que nouveau projet. La configuration incluse construit le site dans `dist`.
3. Mettre à jour les mentions légales avec la raison sociale, la forme, le siège, les identifiants d’immatriculation et les coordonnées complètes de l’hébergeur, ainsi que les informations professionnelles applicables. Confirmer la durée opérationnelle de conservation proposée de 12 mois, les durées des prestataires et les garanties concernant les éventuels transferts hors EEE dans la politique de confidentialité. Confirmer la référence historique entendue comme « Fage Areva » et le contexte d’utilisation des logos.
4. Sur le premier déploiement, vérifier les URL, la remise réelle d’un e-mail de test et l’ouverture de sa pièce jointe. Rattacher ensuite `diaghunter.fr` dans Vercel et reporter les enregistrements web indiqués par Vercel chez le gestionnaire DNS. Conserver les enregistrements de messagerie (MX, SPF, DKIM et DMARC). Vérifier que la boîte `contact@diaghunter.fr` reçoit les messages.
5. Ajouter le domaine à Google Search Console et soumettre `https://diaghunter.fr/sitemap.xml` après mise en ligne.

## Formulaire

Le formulaire ouvre un brouillon adressé à `contact@diaghunter.fr` dans la messagerie configurée sur l’appareil. Le visiteur ajoute ses documents dans le brouillon puis envoie le message lui-même. Si son appareil n’ouvre pas de messagerie, il peut copier le texte préparé dans son webmail. Aucune clé ni variable d’environnement n’est nécessaire.

## Sources éditoriales et techniques

- [INRS — Repérage amiante avant travaux](https://www.inrs.fr/publications/juridique/focus-juridiques/focus-juridique-reperage-amiante-avant-travaux.html)
- [CNIL — Mentions d’information](https://www.cnil.fr/fr/passer-laction/rgpd-exemples-de-mentions-dinformation)
- [CNIL — Cookies](https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi)
- [Google Search Central — Guide SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

Les logos CDC Habitat, Legendre et VINCI Construction proviennent de leurs sites institutionnels. Les visuels RATP, Bouygues Construction et DGA proviennent des fichiers d’identité correspondants sur Wikimedia Commons. Le logo SNCF est repris de l’étude de cas MySmartJourney consacrée à la SNCF. Les liens visibles mènent aux sites institutionnels. L’image de chantier est une illustration créée pour le site.
