# Passeport Numérique de Produit — Batteries de véhicules électriques

Plateforme web de gestion des passeports numériques pour batteries de véhicules électriques, conforme aux exigences du règlement (UE) 2023/1542.

Projet de fin d'études — Maîtrise en génie des technologies de l'information, École de technologie supérieure (ÉTS), sous la direction du professeur Michael Saidani.

## Contexte

À partir du 18 février 2027, toute batterie d'une capacité supérieure à 2 kWh mise sur le marché européen devra être accompagnée d'un passeport numérique. L'article 77 du règlement définit trois niveaux d'accès aux données, et l'annexe XIII précise les informations associées à chacun.

Cette plateforme met en œuvre ce principe : un même passeport présente des informations différentes selon le profil de la personne qui le consulte.

## Démonstration


Application : https://dpp-passport-three.vercel.app
API: https://dpp-passport.onrender.com/api/v1 

L'API est hébergée sur une offre gratuite : la première requête après une période d'inactivité peut prendre une cinquantaine de secondes, le temps que le service se réveille.

## Pile technique

**Serveur** — Node.js, Express, MongoDB, Mongoose, JSON Web Tokens, Joi, Winston
**Client** — React, Vite, React Router, Tailwind CSS, axios
**Hébergement** — Render (API), Vercel (client), MongoDB Atlas (base de données)

## Rôles et droits d'accès

Rôle et portée :

`CONSUMER` :Consultation publique ; rôle attribué par défaut à l'inscription |
`TECHNICIAN` :Données techniques et consignation des interventions de maintenance |
`RECYCLER` : Composition, matériaux critiques et opérations de fin de vie |
`AUDITOR` : Lecture complète, à des fins de contrôle réglementaire |
`ADMIN` : Gestion des passeports et des habilitations |

Les rôles autres que `CONSUMER` s'obtiennent par une demande d'habilitation, soumise à l'approbation d'un administrateur.

## Structure du dépôt

```
dpp-passport/
├── apps/
│   ├── client/          Interface React (Vite)
│   └── server/          API REST (Express)
└── README.md
```

## Installation

Prérequis : Node.js 20 ou plus récent, et une instance MongoDB (locale ou Atlas).

```bash
git clone https://github.com/Massinissaachoui/dpp-passport.git
cd dpp-passport
```

**Serveur**

```bash
cd apps/server
npm install
cp .env.example .env     # puis renseigner les valeurs
npm run dev
```

**Client**, dans un second terminal

```bash
cd apps/client
npm install
npm run dev
```

Le client est alors disponible sur `http://localhost:5173` et l'API sur `http://localhost:5000`.

## Variables d'environnement

**`apps/server/.env`**

```
NODE_ENV=development
PORT=5000
URI_DB=
DB_NAME=dpp_battery
CLIENT_URL=http://localhost:5173
JWT_SECRET=
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=
JWT_REFRESH_EXPIRES_IN=7d
JWT_REFRESH_SHORT_EXPIRES_IN=1d
BCRYPT_SALT=10
LOG_LEVEL=info
```

**`apps/client/.env`**

```
VITE_API_URL=http://localhost:5000/api/v1
```

En développement, les appels passent par le proxy de Vite ; cette variable n'est utilisée qu'en production.

## Authentification

L'authentification repose sur une paire de jetons. Le jeton d'accès, de courte durée, est conservé en mémoire côté client. Le jeton de rafraîchissement est transmis dans un cookie `httpOnly` et stocké en base sous forme d'empreinte.

Chaque rafraîchissement produit un nouveau jeton et invalide le précédent. La présentation d'un jeton déjà utilisé est traitée comme un rejeu : toutes les sessions de l'utilisateur sont alors révoquées.

## Journal des interventions

Les interventions consignées par les techniciens et les recycleurs sont ajoutées en écriture seule : elles ne peuvent être ni modifiées ni supprimées. Leur auteur est déterminé par le serveur à partir du jeton d'authentification, jamais à partir du corps de la requête.

## Auteur

Massinissa Achoui — Maîtrise en génie des TI, ÉTS Montréal
