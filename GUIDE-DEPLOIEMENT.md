# Guide de mise en ligne — NoxasCrafts

## Où on en est

✅ Site en ligne : **https://noxascrafts.netlify.app**
✅ Commande par virement bancaire : fonctionnelle
✅ Commande par TWINT : fonctionnelle (processus manuel, voir ci-dessous)
❌ Paiement automatique par carte (Stripe) : abandonné, pas nécessaire

---

## Comment fonctionne le paiement maintenant

Le site n'a **aucun système de paiement automatique intégré** — c'est un choix
volontaire pour rester 100% conforme aux règles de TWINT et éviter les frais
Stripe. Le processus est semi-manuel, ce qui reste tout à fait gérable au
volume d'une petite boutique artisanale :

1. Le client remplit ses coordonnées sur le site et choisit "TWINT" ou
   "Virement bancaire"
2. Tu reçois une notification e-mail (via Netlify Forms) avec le détail de
   la commande, le montant, et les coordonnées du client
3. **Pour un virement** : tu réponds au client avec ton IBAN
4. **Pour TWINT** : tu génères un lien ou QR de paiement pour le montant
   exact depuis le TWINT Business Portal (voir étape ci-dessous), et tu
   l'envoies au client par e-mail
5. Une fois le paiement reçu, tu mets la pièce en fabrication

---

## Étape A — S'inscrire sur TWINT Business Portal (pour encaisser via TWINT légalement)

⚠️ Important : utiliser ton TWINT personnel (lié à ton numéro de téléphone)
pour encaisser des ventes est interdit par les conditions d'utilisation de
TWINT, qui précisent explicitement que l'app ne doit pas servir à recevoir
des paiements liés à des ventes commerciales. Le TWINT Business Portal est
la solution faite pour ça, et coûte nettement moins cher que Stripe :
**1.3% par transaction, aucun frais fixe, aucun abonnement.**

1. Va sur **twint.ch** → section "Clients commerciaux" → inscription au
   **TWINT Business Portal** (ou cherche "TWINT Business Portal inscription").
2. Renseigne ton activité (NoxasCrafts), ton adresse, et l'IBAN de ton
   compte Bank Cler où tu veux recevoir les paiements.
3. Une fois validé, tu as accès à un tableau de bord où tu peux générer :
   - un **QR code / autocollant** à montant fixe ou variable
   - un **lien de paiement** que tu peux envoyer par e-mail pour un montant
     précis — c'est celui-là qui sera le plus utile pour tes commandes en
     ligne.

Note : l'inscription peut demander des informations sur ton statut
d'activité (nom, adresse, éventuellement numéro IDE si tu es enregistré).
Si tu n'es pas encore inscrit au registre du commerce, tu peux généralement
t'inscrire comme personne physique exerçant une activité indépendante —
vérifie les conditions exactes directement sur le portail.

---

## Étape B — Activer les notifications de commande (Netlify Forms)

1. Va sur **app.netlify.com** → ton site **noxascrafts** → **Forms**
   (dans le menu de gauche)
2. Tu devrais voir le formulaire **commande-facture** listé, avec les
   commandes déjà passées en test
3. Va dans **Form notifications → Add notification → Email notification**
   pour recevoir un e-mail à chaque nouvelle commande

---

## Étape C — Réserver ton nom de domaine (optionnel mais recommandé)

1. Passe par un registraire suisse comme **Infomaniak** ou **Switch** pour
   un `.ch` (~15-20 CHF/an), ou n'importe quel registraire pour un `.com`
2. Dans Netlify : **Site configuration → Domain management → Add a domain**
3. Suis les instructions pour pointer ton domaine vers Netlify (2-3 lignes
   de configuration DNS chez ton registraire)
4. Netlify fournit le certificat HTTPS gratuitement

---

## Ce qu'il reste à personnaliser sur le site

Ces changements se font en éditant les fichiers directement sur GitHub
(clique sur le fichier → icône crayon "Edit" → modifie → "Commit changes").
Netlify republie automatiquement le site à chaque modification sur GitHub.

- **`mentions-legales.html`** : remplace les champs `[entre crochets]` par
  tes vraies informations
- **`cgv.html`** : vérifie/adapte ta politique de retour
- **Adresse e-mail** `contact@noxascrafts.ch` dans `index.html`,
  `mentions-legales.html`, `cgv.html`, `confidentialite.html` : remplace
  par ta vraie adresse
- **Catalogue de produits** : dans `index.html`, cherche la partie qui
  commence par `const products = [` (vers la fin du fichier) — remplace
  les 6 exemples par tes vraies pièces, prix et descriptions

---

## Récapitulatif des coûts

| Poste | Coût |
|---|---|
| Hébergement Netlify | Gratuit |
| Nom de domaine (optionnel) | ~15-20 CHF/an |
| Virement bancaire | Gratuit |
| TWINT Business Portal | 1.3% par transaction, aucun frais fixe |

Dis-moi à quelle étape tu es rendu et je t'aide pour la suite — notamment
pour remplacer les fichiers mis à jour sur GitHub.
