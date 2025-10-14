# Guide d'Installation - Projet Web Dynamique

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (version 18 ou supérieure) : [https://nodejs.org/](https://nodejs.org/)
- **npm** (généralement inclus avec Node.js)
- **MongoDB** (version 4.4 ou supérieure) : [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
- **Git** : [https://git-scm.com/](https://git-scm.com/)

## 🚀 Installation Rapide

### 1. Cloner le projet
```bash
git clone <votre-repo-url>
cd projet-web-dynamique
```

### 2. Installer toutes les dépendances
```bash
npm run install-all
```

### 3. Configurer l'environnement
```bash
# Copier le fichier d'exemple
cp server/env.example server/.env

# Éditer le fichier .env avec vos configurations
```

### 4. Démarrer MongoDB
```bash
# Sur Windows
mongod

# Sur macOS avec Homebrew
brew services start mongodb-community

# Sur Linux
sudo systemctl start mongod
```

### 5. Démarrer l'application
```bash
npm run dev
```

L'application sera accessible sur :
- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:5000

## 📦 Installation Manuelle

### Backend (Server)

```bash
cd server
npm install
npm run build
npm start
```

### Frontend (Client)

```bash
cd client
npm install
npm start
```

## 🐳 Installation avec Docker

### Prérequis Docker
- Docker : [https://www.docker.com/get-started](https://www.docker.com/get-started)
- Docker Compose : [https://docs.docker.com/compose/install/](https://docs.docker.com/compose/install/)

### Démarrage avec Docker Compose

```bash
# Construire et démarrer tous les services
docker-compose up --build

# En mode détaché (arrière-plan)
docker-compose up -d --build
```

### Services Docker
- **Frontend** : http://localhost:3000
- **Backend** : http://localhost:5000
- **MongoDB** : localhost:27017

## ⚙️ Configuration

### Variables d'environnement (server/.env)

```env
# Configuration du serveur
PORT=5000
NODE_ENV=development

# Base de données MongoDB
MONGODB_URI=mongodb://localhost:27017/projet-web-dynamique

# JWT Secret (changez cette valeur en production)
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Variables d'environnement Frontend (client/.env)

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🔧 Scripts Disponibles

### Scripts Principaux
```bash
npm run dev              # Démarre le frontend et le backend
npm run server           # Démarre uniquement le backend
npm run client           # Démarre uniquement le frontend
npm run build            # Compile le frontend pour la production
npm run install-all      # Installe toutes les dépendances
```

### Scripts Backend
```bash
cd server
npm run dev              # Démarre en mode développement
npm run build            # Compile TypeScript
npm start                # Démarre en mode production
npm test                 # Lance les tests
```

### Scripts Frontend
```bash
cd client
npm start                # Démarre en mode développement
npm run build            # Compile pour la production
npm test                 # Lance les tests
npm run eject            # Éjecte Create React App
```

## 🗄️ Base de Données

### Configuration MongoDB

1. **Démarrer MongoDB** :
   ```bash
   mongod
   ```

2. **Créer la base de données** :
   ```bash
   mongo
   use projet-web-dynamique
   ```

3. **Créer un utilisateur administrateur** (optionnel) :
   ```bash
   db.createUser({
     user: "admin",
     pwd: "password123",
     roles: ["readWrite", "dbAdmin"]
   })
   ```

### Collections

L'application créera automatiquement les collections suivantes :
- `users` - Utilisateurs
- `articles` - Articles

## 🧪 Tests

### Backend
```bash
cd server
npm test
```

### Frontend
```bash
cd client
npm test
```

## 🚀 Déploiement

### Déploiement avec Docker

1. **Construire les images** :
   ```bash
   docker-compose build
   ```

2. **Déployer** :
   ```bash
   docker-compose up -d
   ```

### Déploiement Manuel

1. **Backend** :
   ```bash
   cd server
   npm run build
   npm start
   ```

2. **Frontend** :
   ```bash
   cd client
   npm run build
   # Servir le dossier build avec nginx ou apache
   ```

## 🔍 Dépannage

### Problèmes Courants

1. **Port déjà utilisé** :
   ```bash
   # Changer le port dans les fichiers de configuration
   # ou tuer le processus utilisant le port
   lsof -ti:3000 | xargs kill -9  # macOS/Linux
   netstat -ano | findstr :3000   # Windows
   ```

2. **Erreur de connexion MongoDB** :
   - Vérifiez que MongoDB est démarré
   - Vérifiez l'URI de connexion dans `.env`

3. **Erreurs de dépendances** :
   ```bash
   # Supprimer node_modules et réinstaller
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Erreurs TypeScript** :
   ```bash
   # Nettoyer le cache TypeScript
   rm -rf node_modules/.cache
   npm run build
   ```

### Logs

- **Backend** : Les logs apparaissent dans la console
- **Frontend** : Ouvrir les outils de développement du navigateur
- **Docker** : `docker-compose logs -f`

## 📚 Ressources Supplémentaires

- [Documentation React](https://reactjs.org/docs)
- [Documentation Node.js](https://nodejs.org/docs)
- [Documentation MongoDB](https://docs.mongodb.com/)
- [Documentation Material-UI](https://mui.com/)
- [Documentation TypeScript](https://www.typescriptlang.org/docs/)

## 🆘 Support

Si vous rencontrez des problèmes :

1. Vérifiez que tous les prérequis sont installés
2. Consultez les logs d'erreur
3. Vérifiez la configuration des variables d'environnement
4. Assurez-vous que tous les services sont démarrés

Pour plus d'aide, consultez la documentation complète dans le fichier `README.md`.
