# Projet Web Dynamique

Un projet web dynamique moderne utilisant React, Node.js, TypeScript et une base de données.

## 📸 Aperçu de l'Application

### 🏠 Page d'Accueil
![Page d'Accueil](cap/screencapture-localhost-3000-2025-10-15-00_31_35.png)

### 🔐 Authentification
![Page de Connexion](cap/screencapture-localhost-3000-login-2025-10-15-00_32_02.png)
![Page d'Inscription](cap/screencapture-localhost-3000-register-2025-10-15-00_32_11.png)

### 📊 Tableau de Bord
![Tableau de Bord](cap/screencapture-localhost-3000-dashboard-2025-10-15-00_32_41.png)

### 📰 Gestion des Articles
![Liste des Articles](cap/screencapture-localhost-3000-articles-2025-10-15-00_31_49.png)
![Création d'Article](cap/screencapture-localhost-3000-create-article-2025-10-15-00_33_00.png)
![Détail d'Article](cap/screencapture-localhost-3000-articles-68eedc83e09868604171f04b-2025-10-15-00_33_38.png)

### 👤 Profil Utilisateur
![Profil Utilisateur](cap/screencapture-localhost-3000-profile-2025-10-15-00_33_20.png)

### 👑 Interface d'Administration
![Profil Administrateur](cap/profilAdmin.png)

## 🚀 Fonctionnalités

- **Frontend moderne** : React 18 avec TypeScript
- **Backend robuste** : Node.js avec Express et TypeScript
- **Base de données** : MongoDB avec Mongoose
- **Interface utilisateur** : Material-UI pour un design moderne
- **Authentification** : JWT avec bcrypt
- **API RESTful** : Endpoints complets pour toutes les opérations
- **Responsive** : Design adaptatif pour tous les appareils

## 📁 Structure du projet

```
projet-web-dynamique/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/     # Composants réutilisables
│   │   ├── pages/         # Pages de l'application
│   │   ├── services/      # Services API
│   │   ├── hooks/         # Hooks personnalisés
│   │   └── utils/         # Utilitaires
├── server/                # Backend Node.js
│   ├── src/
│   │   ├── controllers/   # Contrôleurs
│   │   ├── models/        # Modèles de données
│   │   ├── routes/        # Routes API
│   │   ├── middleware/    # Middleware
│   │   └── utils/         # Utilitaires
└── shared/                # Types partagés
```

## 🛠️ Installation

1. **Cloner le projet**
   ```bash
   git clone <repository-url>
   cd projet-web-dynamique
   ```

2. **Installer toutes les dépendances**
   ```bash
   npm run install-all
   ```

3. **Configurer les variables d'environnement**
   ```bash
   cp server/.env.example server/.env
   # Éditer server/.env avec vos configurations
   ```

4. **Démarrer le projet**
   ```bash
   npm run dev
   ```

## 🌐 Accès

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:5000
- **Documentation API** : http://localhost:5000/api-docs

## 📚 Technologies utilisées

### Frontend
- React 18
- TypeScript
- Material-UI (MUI)
- React Router
- Axios
- React Query

### Backend
- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcrypt
- CORS

## 🔧 Scripts disponibles

- `npm run dev` : Démarre le frontend et le backend en mode développement
- `npm run client` : Démarre uniquement le frontend
- `npm run server` : Démarre uniquement le backend
- `npm run build` : Compile le frontend pour la production
- `npm run install-all` : Installe toutes les dépendances

## 📝 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/profile` - Profil utilisateur

### Utilisateurs
- `GET /api/users` - Liste des utilisateurs
- `GET /api/users/:id` - Détails d'un utilisateur
- `PUT /api/users/:id` - Mise à jour d'un utilisateur
- `DELETE /api/users/:id` - Suppression d'un utilisateur

### Articles
- `GET /api/articles` - Liste des articles
- `POST /api/articles` - Créer un article
- `GET /api/articles/:id` - Détails d'un article
- `PUT /api/articles/:id` - Mise à jour d'un article
- `DELETE /api/articles/:id` - Suppression d'un article

## 🤝 Contribution

1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commit vos changements
4. Push vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.
