# 🚀 Démarrage Rapide - Projet Web Dynamique

## ⚡ Installation Express (5 minutes)

### 1. Prérequis
- Node.js 18+ installé
- MongoDB installé et démarré

### 2. Installation
```bash
# Cloner et installer
git clone <votre-repo>
cd projet-web-dynamique
npm run install-all

# Configurer
cp server/env.example server/.env

# Démarrer
npm run dev
```

### 3. Accès
- **Frontend** : http://localhost:3000
- **Backend** : http://localhost:5000

## 🎯 Première Utilisation

### 1. Créer un compte
- Aller sur http://localhost:3000/register
- Remplir le formulaire d'inscription

### 2. Se connecter
- Aller sur http://localhost:3000/login
- Utiliser vos identifiants

### 3. Explorer
- **Dashboard** : Tableau de bord personnel
- **Articles** : Voir tous les articles
- **Créer un article** : Publier du contenu
- **Profil** : Gérer votre compte

## 🐳 Avec Docker (Alternative)

```bash
# Démarrer tout avec Docker
docker-compose up --build

# Accès identique
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
```

## 📱 Fonctionnalités Principales

- ✅ **Authentification** : Inscription/Connexion sécurisée
- ✅ **Articles** : CRUD complet avec recherche et filtres
- ✅ **Tableau de bord** : Vue d'ensemble des statistiques
- ✅ **Profil utilisateur** : Gestion du compte
- ✅ **Design responsive** : Compatible mobile/desktop
- ✅ **API REST** : Endpoints documentés

## 🔧 Configuration Rapide

### Variables importantes (.env)
```env
MONGODB_URI=mongodb://localhost:27017/projet-web-dynamique
JWT_SECRET=votre-cle-secrete-ici
PORT=5000
```

## 🆘 Problèmes Courants

| Problème | Solution |
|----------|----------|
| Port 3000 occupé | `lsof -ti:3000 \| xargs kill -9` |
| MongoDB non démarré | `mongod` ou `brew services start mongodb-community` |
| Erreurs de dépendances | `rm -rf node_modules && npm install` |

## 📚 Documentation Complète

- [README.md](README.md) - Documentation complète
- [INSTALLATION.md](INSTALLATION.md) - Guide d'installation détaillé
- [API Documentation](http://localhost:5000/api/health) - Documentation API

---

**Prêt en 5 minutes !** 🎉
