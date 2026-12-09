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

## Chatbot Ollama de diaghunter.fr

Le site appelle `/api/conversation` sur Vercel. Cette fonction appelle une passerelle HTTPS dédiée avec un jeton secret. La passerelle relaie vers le modèle Ollama local et utilise les fiches publiques de ce dépôt comme base d’orientation. Le site affiche le guide thématique lorsque l’IA est indisponible. Aucun compte Captain Hunter ou accès au dépôt du .com n’est requis.

### Sur le PC Windows qui exécute Ollama

1. Récupérer la dernière version de ce dépôt avec GitHub Desktop. Dans PowerShell, depuis le dossier du projet, lancer `ollama list` et relever le nom exact d’un modèle local conversationnel.
2. Choisir le modèle et démarrer la passerelle (Node.js 22 ou supérieur). Le jeton est propre au .fr et la deuxième commande le copie pour la configuration Vercel.

```powershell
$env:DIAG_OLLAMA_GATEWAY_TOKEN = node -p "require('node:crypto').randomBytes(32).toString('hex')"
$env:DIAG_OLLAMA_GATEWAY_TOKEN | Set-Clipboard
$env:DIAG_OLLAMA_MODEL = 'NOM-DU-MODELE-LOCAL'
node .\ollama-gateway.mjs
```

3. Publier **uniquement la passerelle locale `127.0.0.1:4783`** derrière un tunnel HTTPS stable, par exemple Tailscale Funnel si disponible sur le PC. Avec Tailscale déjà connecté et Funnel autorisé, lancer `tailscale funnel --bg 4783` dans une autre fenêtre et relever l’URL HTTPS affichée. La route à renseigner est cette URL suivie de `/conversation`. La passerelle vérifie le jeton avant d’interroger le modèle. Le port Ollama 11434 reste local.

### Sur Vercel, dans le projet diag

Ajouter en Production `DIAG_OLLAMA_GATEWAY_URL` (URL HTTPS complète se terminant par `/conversation`) et `DIAG_OLLAMA_GATEWAY_TOKEN` (valeur du presse-papiers), puis redéployer. Garder la même clé au redémarrage du PC. Conserver cette clé dans un gestionnaire de mots de passe et ne jamais la partager ni la committer. Le PC, Ollama, le tunnel et la passerelle doivent rester actifs pour les réponses IA.

Références : [API Ollama](https://docs.ollama.com/api/chat), [Tailscale Funnel](https://tailscale.com/docs/reference/tailscale-cli/funnel).
