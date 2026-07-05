# Guide de mise en ligne — NoxasCrafts

Ce guide t'accompagne pour publier le site et activer les paiements.
Compte à créer toi-même à chaque étape (je ne peux pas créer de comptes
ou entrer tes identifiants à ta place) — mais tout le code est déjà prêt.

---

## Étape 1 — Créer un compte Netlify (hébergement, gratuit)

1. Va sur **netlify.com** → "Sign up" (tu peux t'inscrire avec ton e-mail ou GitHub).
2. Une fois connecté, clique sur **"Add new site" → "Deploy manually"**.
3. Fais glisser le dossier complet du site (tous les fichiers que je t'ai donnés :
   `index.html`, `success.html`, `cancel.html`, les pages légales, le dossier
   `netlify/`, `netlify.toml`, `package.json`, les images) dans la zone de dépôt.
4. Netlify te donne immédiatement une adresse du type
   `https://nom-au-hasard.netlify.app` — ton site est en ligne.

> Note technique : les fonctions de paiement (`netlify/functions/create-checkout.js`)
> nécessitent que Netlify installe le paquet `stripe`. Si tu déploies en glissant le
> dossier (drag & drop), Netlify n'installera pas automatiquement les dépendances
> `npm`. La méthode fiable est de connecter un dépôt GitHub (étape 1bis ci-dessous) —
> dis-le-moi et je t'aide à créer ce dépôt avec Claude Code ou en te guidant pas à pas.

### Étape 1bis (recommandée) — Déploiement via GitHub
1. Crée un compte sur **github.com** (gratuit).
2. Crée un nouveau dépôt, par exemple `noxascrafts-site`.
3. Mets-y tous les fichiers du site.
4. Dans Netlify : "Add new site" → "Import an existing project" → connecte GitHub
   → choisis ton dépôt. Netlify installera automatiquement `stripe` via `package.json`
   à chaque mise à jour.

---

## Étape 2 — Réserver ton nom de domaine

1. Passe par un registraire suisse comme **Infomaniak** ou **Switch** (pour un `.ch`),
   ou tout registraire pour `.com` — compte ~15-20 CHF/an.
2. Une fois le domaine acheté, dans Netlify : **Site settings → Domain management
   → Add a domain** → suis les instructions pour pointer ton domaine vers Netlify
   (ça revient à copier 1-2 lignes de configuration DNS chez ton registraire).
3. Netlify fournit un certificat HTTPS gratuit automatiquement.

---

## Étape 3 — Créer un compte Stripe (paiement carte + TWINT)

1. Va sur **stripe.com** → crée un compte, indique la Suisse comme pays.
2. Dans le tableau de bord Stripe, active le mode **"Test"** d'abord (en haut à
   droite) pour faire des essais sans vrai argent.
3. Va dans **Paramètres → Moyens de paiement** et active **TWINT** (nécessite un
   compte Stripe activé pour de vrais paiements — l'activation complète demande
   de renseigner tes informations d'entreprise/IBAN pour recevoir les fonds).
4. Récupère ta **clé secrète** : **Développeurs → Clés API → Clé secrète**
   (commence par `sk_test_...` en mode test, `sk_live_...` en mode réel).

### Ajouter la clé dans Netlify (jamais dans le code)
1. Dans Netlify : **Site settings → Environment variables → Add a variable**.
2. Nom : `STRIPE_SECRET_KEY`
3. Valeur : ta clé secrète Stripe (colle-la directement dans Netlify, jamais
   dans un fichier du site).
4. Redéploie le site (Netlify le fait automatiquement après l'ajout).

Une fois les tests concluants avec la clé `sk_test_...`, remplace-la par ta
clé `sk_live_...` pour passer en paiement réel.

---

## Étape 4 — Activer les commandes par facture/virement

Le formulaire "Commander par facture / virement" utilise **Netlify Forms**,
déjà intégré au code — aucune configuration technique nécessaire de ta part
au-delà du déploiement.

1. Dans Netlify : **Site settings → Forms**, tu verras apparaître le formulaire
   `commande-facture` après le premier déploiement.
2. Va dans **Forms → Form notifications → Add notification → Email notification**
   pour recevoir un e-mail à chaque commande par virement.
3. Pense à indiquer tes coordonnées bancaires (IBAN) dans l'e-mail de réponse
   que tu enverras au client, ou je peux t'aider à automatiser un e-mail de
   confirmation avec l'IBAN pré-rempli (via Make, que tu utilises déjà).

---

## Étape 5 — (Optionnel) Automatiser le suivi des commandes avec Make

Comme tu utilises déjà Make (Integromat), tu peux :
- Connecter le module **Netlify** (ou un webhook) pour qu'à chaque nouvelle
  commande par virement, une ligne soit ajoutée automatiquement dans un
  Google Sheet, avec envoi d'un e-mail de confirmation au client contenant
  l'IBAN.
- Connecter le module **Stripe** de Make pour qu'à chaque paiement en ligne
  réussi, tu reçoives une notification (WhatsApp, e-mail, Sheet) avec le
  détail de la commande.

Dis-moi quand tu es prêt pour cette partie, je peux te fournir un scénario
Make prêt à importer.

---

## Récapitulatif des coûts

| Poste | Coût |
|---|---|
| Nom de domaine | ~15-20 CHF/an |
| Hébergement Netlify | Gratuit (largement suffisant pour ce trafic) |
| Paiement Stripe | Pas d'abonnement — ~2.9% + 0.30 CHF par paiement carte/TWINT |
| Make.com (optionnel) | Gratuit jusqu'à 1000 opérations/mois |

Total mensuel réel hors commissions de vente : proche de 0 CHF, largement dans
ton budget de 5-20 CHF/mois.

---

## Ce qu'il reste à personnaliser dans le code

- `mentions-legales.html` : remplace les champs `[entre crochets]` par tes
  vraies informations (nom, adresse, statut de l'activité).
- `cgv.html` : vérifie/adapte ta politique de retour.
- L'adresse `contact@noxascrafts.ch` dans `index.html`, `mentions-legales.html`,
  `cgv.html` et `confidentialite.html` : remplace par ta vraie adresse e-mail.
- Le catalogue de produits (tableau `products` dans `index.html`, vers la fin
  du fichier) : remplace les 6 exemples par tes vraies pièces, prix et photos.

Dis-moi à quelle étape tu es rendu et je t'aide pour la suite.
