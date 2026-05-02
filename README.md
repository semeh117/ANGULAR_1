# 📚 Gestion de Bibliothèque

Application web complète de gestion de bibliothèque permettant d'administrer des livres et des auteurs. Ce projet a été développé avec une architecture séparée : un backend en **Node.js/Express** et un frontend en **Angular 17**.

## ✨ Fonctionnalités
- **CRUD Livres** : Ajout, modification, suppression et affichage détaillé d'un livre.
- **CRUD Auteurs** : Gestion des auteurs (nom, biographie, date de naissance).
- **Recherche & Filtrage** : Recherche en temps réel par titre de livre ou nom d'auteur.
- **Upload d'images** : Ajout d'une image de couverture pour chaque livre.
- **Sécurité** : Authentification basique simulée pour accéder à la modification des données.

---

## 🛠️ Prérequis
Avant de lancer le projet, assurez-vous d'avoir installé :
- [Node.js](https://nodejs.org/) (version 18+ recommandée)
- [Angular CLI](https://angular.io/cli) (version 17) : `npm install -g @angular/cli`
- [MongoDB](https://www.mongodb.com/) (En local ou un cluster MongoDB Atlas)

---

## ⚙️ Installation et Configuration

### 1. Backend (Serveur API)
Le backend est construit avec Node.js, Express et Mongoose.

```bash
# 1. Allez dans le dossier Backend
cd Backend

# 2. Installez les dépendances
npm install
```

**Configuration de la base de données :**
Créez un fichier nommé `.env` à la racine du dossier `Backend` et ajoutez-y la ligne suivante (modifiez l'URI si vous utilisez MongoDB Atlas) :
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/gestion_biblio
```

### 2. Frontend (Interface Utilisateur)
Le frontend est développé avec Angular 17.

```bash
# 1. Allez dans le dossier frontend
cd frontend

# 2. Installez les dépendances
npm install
```

---

## 🚀 Lancement de l'application

Pour que l'application fonctionne, vous devez lancer le backend et le frontend simultanément dans deux terminaux séparés.

### Lancer le Backend
```bash
cd Backend
npm start
# ou avec nodemon pour le développement :
npm run dev
```
*Le serveur API sera accessible sur `http://localhost:3000`.*

### Lancer le Frontend
```bash
cd frontend
ng serve -o
```
*L'application s'ouvrira automatiquement dans votre navigateur sur `http://localhost:4200`.*

---

## 🧪 Routes de l'API (Tests)

Si vous souhaitez tester l'API directement sans passer par l'interface graphique (via Postman, Insomnia, ou cURL), voici la liste complète des routes disponibles. Le serveur écoute par défaut sur le port `3000`.

### 👨‍🏫 Auteurs (`http://localhost:3000/api/auteurs`)

| Méthode | Route | Description | Corps de la requête (JSON) |
|---|---|---|---|
| **GET** | `/api/auteurs` | Récupérer tous les auteurs | *Aucun* |
| **GET** | `/api/auteurs/:id` | Récupérer un auteur spécifique | *Aucun* |
| **POST** | `/api/auteurs` | Ajouter un nouvel auteur | `{ "nom": "Victor Hugo", "biographie": "Écrivain...", "dateNaissance": "1802-02-26" }` |
| **PUT** | `/api/auteurs/:id` | Modifier un auteur | `{ "nom": "V. Hugo" }` |
| **DELETE** | `/api/auteurs/:id` | Supprimer un auteur | *Aucun* |

### 📚 Livres (`http://localhost:3000/api/livres`)

| Méthode | Route | Description | Corps de la requête (JSON) |
|---|---|---|---|
| **GET** | `/api/livres` | Récupérer tous les livres (avec détails de l'auteur) | *Aucun* |
| **GET** | `/api/livres/:id` | Récupérer un livre spécifique | *Aucun* |
| **POST** | `/api/livres` | Ajouter un nouveau livre | `{ "titre": "Les Misérables", "auteur": "ID_DE_LAUTEUR", "resume": "...", "disponibilite": true }` |
| **PUT** | `/api/livres/:id` | Modifier un livre | `{ "disponibilite": false }` |
| **DELETE** | `/api/livres/:id` | Supprimer un livre | *Aucun* |

> 💡 **Note pour les tests :** Lors de la création d'un livre (POST `/api/livres`), le champ `auteur` attend l'identifiant (`_id` MongoDB) d'un auteur existant. Vous devez donc d'abord créer un auteur et récupérer son ID.
