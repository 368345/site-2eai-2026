# Site officiel 2EAI-SUARL

Code autonome du site vitrine institutionnel de 2EAI-SUARL. Cette version est destinée à être déployée sur un hébergement web classique ou chez GoDaddy avec un domaine personnalisé.

## Déploiement simple chez GoDaddy

1. Installer Node.js 20 ou une version plus récente sur l’ordinateur.
2. Dans ce dossier, exécuter `npm install` puis `npm run build`.
3. Ouvrir le dossier `dist` créé par la compilation.
4. Envoyer tout le contenu de `dist` dans le dossier public du domaine, généralement `public_html`.
5. Vérifier que `index.html` et `robots.txt` sont directement dans `public_html`.
6. Activer le certificat SSL/HTTPS dans GoDaddy.

## Développement local

```bash
npm install
npm run dev
```

Le site sera disponible sur `http://localhost:3000`.

## Contact

Le formulaire prépare un e-mail vers `2eai.mauri@gmail.com`. Le bouton WhatsApp utilise le numéro `+222 26334934`.

## Vérification Apple Developer

Si Apple demande une vérification du domaine, utiliser exactement le fichier ou l’enregistrement DNS fourni dans le compte Apple Developer. Un fichier demandé par Apple peut être placé dans `public/.well-known/` avant la compilation, puis publié dans `/.well-known/`.
