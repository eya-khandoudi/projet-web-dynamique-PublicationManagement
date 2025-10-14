# 🗄️ Configuration de la Base de Données

## ✅ Base de Données Initialisée !

La base de données MongoDB a été configurée et initialisée avec succès avec des données de test.

### 📊 Données de Test Créées

#### 👥 Utilisateurs
- **Administrateur** : `admin@example.com` / `admin123`
- **Utilisateur** : `john@example.com` / `password123`

#### 📰 Articles (4 articles créés)
- Article de bienvenue
- Guide TypeScript
- Architecture web moderne
- MongoDB NoSQL

### 🚀 Démarrage de l'Application

L'application est maintenant prête ! Vous pouvez :

1. **Accéder au frontend** : http://localhost:3000
2. **Accéder au backend API** : http://localhost:5000
3. **Tester la connexion** : http://localhost:5000/api/health

### 🔧 Commandes Utiles

#### Réinitialiser la base de données
```bash
cd server
npm run init-db
```

#### Connexion MongoDB directe
```bash
mongo
use projet-web-dynamique
```

#### Voir les collections
```bash
show collections
```

#### Voir les utilisateurs
```bash
db.users.find().pretty()
```

#### Voir les articles
```bash
db.articles.find().pretty()
```

### 📝 Structure de la Base de Données

#### Collection `users`
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  firstName: String,
  lastName: String,
  role: String (user|admin|moderator),
  avatar: String,
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

#### Collection `articles`
```javascript
{
  _id: ObjectId,
  title: String,
  content: String,
  excerpt: String,
  author: ObjectId (référence vers users),
  category: String,
  tags: [String],
  featuredImage: String,
  status: String (draft|published|archived),
  views: Number,
  likes: Number,
  isFeatured: Boolean,
  publishedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 🛠️ Maintenance

#### Sauvegarder la base de données
```bash
mongodump --db projet-web-dynamique --out ./backup
```

#### Restaurer la base de données
```bash
mongorestore --db projet-web-dynamique ./backup/projet-web-dynamique
```

#### Vider la base de données
```bash
mongo projet-web-dynamique --eval "db.dropDatabase()"
```

### 🔍 Monitoring

#### Voir les statistiques
```bash
mongo projet-web-dynamique --eval "db.stats()"
```

#### Voir les index
```bash
mongo projet-web-dynamique --eval "db.users.getIndexes()"
mongo projet-web-dynamique --eval "db.articles.getIndexes()"
```

### ⚠️ Dépannage

#### Problème de connexion MongoDB
```bash
# Vérifier si MongoDB est démarré
mongod --version

# Démarrer MongoDB
mongod

# Sur Windows, vérifier les services
services.msc
```

#### Port déjà utilisé
```bash
# Changer le port dans .env
MONGODB_URI=mongodb://localhost:27018/projet-web-dynamique
```

#### Erreur de permissions
```bash
# Vérifier les permissions du dossier de données MongoDB
# Windows: C:\data\db\
# Linux/Mac: /data/db/
```

### 📚 Ressources

- [Documentation MongoDB](https://docs.mongodb.com/)
- [MongoDB Compass](https://www.mongodb.com/products/compass) - Interface graphique
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) - Version cloud

---

**🎉 Votre base de données est prête ! L'application devrait maintenant fonctionner parfaitement.**
