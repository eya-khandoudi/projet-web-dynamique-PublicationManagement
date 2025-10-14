# 📚 Documentation API - Projet Web Dynamique

## 🔗 Base URL
```
http://localhost:5000/api
```

## 🔐 Authentification

L'API utilise JWT (JSON Web Tokens) pour l'authentification. Incluez le token dans l'en-tête Authorization :

```
Authorization: Bearer <votre-token>
```

## 📝 Endpoints

### 🔑 Authentification

#### POST /auth/register
Inscription d'un nouvel utilisateur.

**Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "motdepasse123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Utilisateur créé avec succès",
  "data": {
    "user": {
      "id": "user_id",
      "username": "john_doe",
      "email": "john@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "user"
    },
    "token": "jwt_token_here"
  }
}
```

#### POST /auth/login
Connexion utilisateur.

**Body:**
```json
{
  "email": "john@example.com",
  "password": "motdepasse123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Connexion réussie",
  "data": {
    "user": {
      "id": "user_id",
      "username": "john_doe",
      "email": "john@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "user",
      "avatar": null,
      "lastLogin": "2024-01-15T10:30:00Z"
    },
    "token": "jwt_token_here"
  }
}
```

#### GET /auth/profile
Récupérer le profil de l'utilisateur connecté.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id",
      "username": "john_doe",
      "email": "john@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "user",
      "avatar": null,
      "isActive": true,
      "lastLogin": "2024-01-15T10:30:00Z",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  }
}
```

#### PUT /auth/profile
Mettre à jour le profil utilisateur.

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "avatar": "https://example.com/avatar.jpg"
}
```

### 👥 Utilisateurs

#### GET /users
Récupérer la liste des utilisateurs (Admin/Moderator uniquement).

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `page` (number): Numéro de page (défaut: 1)
- `limit` (number): Nombre d'éléments par page (défaut: 10)
- `search` (string): Recherche par nom, email, username
- `role` (string): Filtrer par rôle

**Response:**
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "user_id",
        "username": "john_doe",
        "email": "john@example.com",
        "firstName": "John",
        "lastName": "Doe",
        "role": "user",
        "isActive": true,
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "pages": 1
    }
  }
}
```

#### GET /users/:id
Récupérer un utilisateur par ID.

**Headers:** `Authorization: Bearer <token>`

#### PUT /users/:id
Mettre à jour un utilisateur (Admin uniquement).

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "role": "moderator",
  "isActive": true
}
```

#### DELETE /users/:id
Supprimer un utilisateur (Admin uniquement).

**Headers:** `Authorization: Bearer <token>`

### 📰 Articles

#### GET /articles
Récupérer la liste des articles.

**Query Parameters:**
- `page` (number): Numéro de page
- `limit` (number): Nombre d'éléments par page
- `search` (string): Recherche dans titre, contenu, extrait
- `category` (string): Filtrer par catégorie
- `status` (string): Filtrer par statut (draft, published, archived)
- `sortBy` (string): Trier par (createdAt, updatedAt, title, views, likes, publishedAt)
- `sortOrder` (string): Ordre de tri (asc, desc)

**Response:**
```json
{
  "success": true,
  "data": {
    "articles": [
      {
        "_id": "article_id",
        "title": "Titre de l'article",
        "content": "Contenu complet de l'article...",
        "excerpt": "Extrait de l'article...",
        "author": {
          "_id": "author_id",
          "username": "john_doe",
          "firstName": "John",
          "lastName": "Doe",
          "avatar": null
        },
        "category": "technologie",
        "tags": ["react", "nodejs", "typescript"],
        "featuredImage": "https://example.com/image.jpg",
        "status": "published",
        "views": 150,
        "likes": 25,
        "isFeatured": true,
        "publishedAt": "2024-01-15T10:30:00Z",
        "createdAt": "2024-01-15T10:00:00Z",
        "updatedAt": "2024-01-15T10:30:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 9,
      "total": 1,
      "pages": 1
    }
  }
}
```

#### GET /articles/:id
Récupérer un article par ID (incrémente automatiquement le nombre de vues).

**Response:**
```json
{
  "success": true,
  "data": {
    "article": {
      "_id": "article_id",
      "title": "Titre de l'article",
      "content": "Contenu complet...",
      "excerpt": "Extrait...",
      "author": {
        "_id": "author_id",
        "username": "john_doe",
        "firstName": "John",
        "lastName": "Doe",
        "avatar": null
      },
      "category": "technologie",
      "tags": ["react", "nodejs"],
      "featuredImage": "https://example.com/image.jpg",
      "status": "published",
      "views": 151,
      "likes": 25,
      "isFeatured": true,
      "publishedAt": "2024-01-15T10:30:00Z",
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  }
}
```

#### POST /articles
Créer un nouvel article.

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "title": "Nouvel article",
  "content": "Contenu de l'article...",
  "excerpt": "Extrait de l'article...",
  "category": "technologie",
  "tags": ["react", "nodejs"],
  "featuredImage": "https://example.com/image.jpg",
  "status": "published"
}
```

#### PUT /articles/:id
Mettre à jour un article (auteur ou admin uniquement).

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "title": "Titre modifié",
  "content": "Contenu modifié...",
  "status": "published",
  "isFeatured": true
}
```

#### DELETE /articles/:id
Supprimer un article (auteur ou admin uniquement).

**Headers:** `Authorization: Bearer <token>`

#### POST /articles/:id/like
Liker un article.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Article liké avec succès",
  "data": {
    "likes": 26
  }
}
```

### 🏥 Santé de l'API

#### GET /health
Vérifier l'état de l'API.

**Response:**
```json
{
  "message": "API fonctionne correctement",
  "timestamp": "2024-01-15T10:30:00Z",
  "environment": "development"
}
```

## 📊 Codes de Statut HTTP

| Code | Description |
|------|-------------|
| 200 | Succès |
| 201 | Créé avec succès |
| 400 | Données invalides |
| 401 | Non authentifié |
| 403 | Accès refusé |
| 404 | Ressource non trouvée |
| 500 | Erreur serveur |

## 🔒 Rôles et Permissions

| Rôle | Permissions |
|------|-------------|
| `user` | CRUD sur ses propres articles, lecture des autres articles |
| `moderator` | Toutes permissions utilisateur + gestion des articles |
| `admin` | Toutes permissions + gestion des utilisateurs |

## 🏷️ Catégories d'Articles

- `technologie`
- `sport`
- `politique`
- `culture`
- `santé`
- `voyage`
- `cuisine`
- `autre`

## 📝 Statuts d'Articles

- `draft` - Brouillon
- `published` - Publié
- `archived` - Archivé

## ⚠️ Gestion d'Erreurs

Toutes les erreurs suivent le format :

```json
{
  "success": false,
  "message": "Description de l'erreur",
  "errors": [
    {
      "field": "email",
      "message": "Veuillez entrer un email valide"
    }
  ]
}
```

## 🔄 Pagination

Tous les endpoints de liste supportent la pagination :

```json
{
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

## 📱 Exemples d'Utilisation

### JavaScript/Fetch
```javascript
// Connexion
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'motdepasse123'
  })
});

const data = await response.json();
const token = data.data.token;

// Récupérer les articles
const articlesResponse = await fetch('http://localhost:5000/api/articles', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

### cURL
```bash
# Connexion
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"motdepasse123"}'

# Récupérer les articles
curl -X GET http://localhost:5000/api/articles \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```
