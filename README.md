# Backend E-commerce

API REST avec NestJS, MongoDB et Mongoose.

## Installation
1. `npm install --legacy-peer-deps`
2. Créer un fichier `.env` avec `PORT` et `MONGODB_URI`
3. `npm run start:dev`

Documentation Swagger : http://localhost:3000/api

## Routes
| Méthode | Route | Rôle |
|---|---|---|
| POST | /users | Créer un utilisateur |
| GET | /users/:id | Lire un utilisateur |
| GET | /products | Lister les produits |
| GET | /products/:id | Lire un produit |
| POST | /products | Créer un produit |
| PATCH | /products/:id | Modifier un produit |
| DELETE | /products/:id | Supprimer un produit |