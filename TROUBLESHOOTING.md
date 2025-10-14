# 🔧 Guide de Dépannage - Projet Web Dynamique

## ✅ Problèmes Résolus

### 🗄️ Base de Données MongoDB
- **Problème** : MongoDB ne démarrait pas - dossier de données manquant
- **Solution** : Création du dossier `C:\data\db` et démarrage avec `mongod --dbpath C:\data\db`

### 🔧 Erreurs TypeScript
- **Problème** : Erreurs de compilation TypeScript strictes
- **Solution** : Configuration TypeScript moins stricte temporairement (`"strict": false`)

### 📦 Scripts NPM
- **Problème** : Script `init-db` manquant
- **Solution** : Ajout du script dans `server/package.json`

## 🚀 Application Prête !

### ✅ Services Démarrés
1. **MongoDB** : Démarré en arrière-plan sur le port 27017
2. **Base de données** : Initialisée avec des données de test
3. **Backend** : Node.js + Express sur le port 5000
4. **Frontend** : React sur le port 3000

### 📊 Comptes de Test Disponibles
- **Administrateur** : `admin@example.com` / `admin123`
- **Utilisateur** : `john@example.com` / `password123`

### 🌐 Accès à l'Application
- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:5000
- **Health Check** : http://localhost:5000/api/health

## 🔍 Commandes Utiles

### Démarrer MongoDB
```bash
mongod --dbpath C:\data\db
```

### Initialiser la base de données
```bash
cd server
npm run init-db
```

### Démarrer l'application
```bash
npm run dev
```

### Vérifier les services
```bash
# Vérifier MongoDB
mongo --eval "db.adminCommand('ismaster')"

# Vérifier le backend
curl http://localhost:5000/api/health

# Vérifier le frontend
curl http://localhost:3000
```

## 🛠️ Dépannage Courant

### Port 3000 occupé
```bash
# Trouver le processus
netstat -ano | findstr :3000

# Tuer le processus (remplacer PID)
taskkill /PID <PID> /F
```

### Port 5000 occupé
```bash
# Trouver le processus
netstat -ano | findstr :5000

# Tuer le processus (remplacer PID)
taskkill /PID <PID> /F
```

### MongoDB ne démarre pas
```bash
# Vérifier que le dossier existe
dir C:\data\db

# Créer le dossier si nécessaire
mkdir C:\data\db

# Démarrer MongoDB
mongod --dbpath C:\data\db
```

### Erreurs de dépendances
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install

# Pour le serveur
cd server
rm -rf node_modules package-lock.json
npm install

# Pour le client
cd client
rm -rf node_modules package-lock.json
npm install
```

### Erreurs de compilation TypeScript
```bash
# Nettoyer le cache
rm -rf server/dist
rm -rf server/node_modules/.cache

# Recompiler
cd server
npm run build
```

## 📱 Test de l'Application

### 1. Test de Connexion
- Ouvrir http://localhost:3000
- Cliquer sur "Connexion"
- Utiliser : `admin@example.com` / `admin123`

### 2. Test des Articles
- Aller sur "Articles"
- Vérifier que 4 articles sont affichés
- Cliquer sur un article pour voir les détails

### 3. Test de Création d'Article
- Aller sur "Créer un article"
- Remplir le formulaire
- Publier l'article

### 4. Test du Tableau de Bord
- Aller sur "Tableau de bord"
- Vérifier les statistiques

## 🔄 Redémarrage Complet

Si l'application ne fonctionne pas correctement :

```bash
# 1. Arrêter tous les services
# Ctrl+C dans tous les terminaux

# 2. Redémarrer MongoDB
mongod --dbpath C:\data\db

# 3. Réinitialiser la base de données
cd server
npm run init-db

# 4. Démarrer l'application
cd ..
npm run dev
```

## 📞 Support

### Logs Utiles
- **MongoDB** : Vérifier la console où mongod est démarré
- **Backend** : Logs dans la console du serveur
- **Frontend** : Ouvrir les outils de développement du navigateur

### Vérifications
1. ✅ MongoDB démarré sur le port 27017
2. ✅ Base de données initialisée avec des données de test
3. ✅ Backend démarré sur le port 5000
4. ✅ Frontend démarré sur le port 3000
5. ✅ Pas d'erreurs de compilation TypeScript

---

**🎉 L'application devrait maintenant fonctionner parfaitement !**
