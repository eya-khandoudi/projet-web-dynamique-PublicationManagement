const express = require('express');
const { body, param, query } = require('express-validator');
const { 
  getArticles, 
  getArticleById, 
  createArticle, 
  updateArticle, 
  deleteArticle, 
  likeArticle 
} = require('../controllers/articleController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Validation pour la création d'un article
const createArticleValidation = [
  body('title')
    .notEmpty()
    .withMessage('Le titre est requis')
    .isLength({ max: 200 })
    .withMessage('Le titre ne peut pas dépasser 200 caractères'),
  body('content')
    .notEmpty()
    .withMessage('Le contenu est requis')
    .isLength({ min: 50 })
    .withMessage('Le contenu doit contenir au moins 50 caractères'),
  body('excerpt')
    .notEmpty()
    .withMessage('L\'extrait est requis')
    .isLength({ max: 500 })
    .withMessage('L\'extrait ne peut pas dépasser 500 caractères'),
  body('category')
    .isIn(['technologie', 'sport', 'politique', 'culture', 'santé', 'voyage', 'cuisine', 'autre'])
    .withMessage('Catégorie invalide'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Les tags doivent être un tableau'),
  body('featuredImage')
    .optional()
    .isURL()
    .withMessage('L\'image mise en avant doit être une URL valide'),
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived'])
    .withMessage('Le statut doit être draft, published ou archived')
];

// Validation pour la mise à jour d'un article
const updateArticleValidation = [
  body('title')
    .optional()
    .isLength({ max: 200 })
    .withMessage('Le titre ne peut pas dépasser 200 caractères'),
  body('content')
    .optional()
    .isLength({ min: 50 })
    .withMessage('Le contenu doit contenir au moins 50 caractères'),
  body('excerpt')
    .optional()
    .isLength({ max: 500 })
    .withMessage('L\'extrait ne peut pas dépasser 500 caractères'),
  body('category')
    .optional()
    .isIn(['technologie', 'sport', 'politique', 'culture', 'santé', 'voyage', 'cuisine', 'autre'])
    .withMessage('Catégorie invalide'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Les tags doivent être un tableau'),
  body('featuredImage')
    .optional()
    .isURL()
    .withMessage('L\'image mise en avant doit être une URL valide'),
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived'])
    .withMessage('Le statut doit être draft, published ou archived'),
  body('isFeatured')
    .optional()
    .isBoolean()
    .withMessage('isFeatured doit être un booléen')
];

// Validation pour l'ID article
const articleIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('ID article invalide')
];

// Validation pour les paramètres de requête
const queryValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('La page doit être un entier positif'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('La limite doit être entre 1 et 100'),
  query('category')
    .optional()
    .isIn(['technologie', 'sport', 'politique', 'culture', 'santé', 'voyage', 'cuisine', 'autre'])
    .withMessage('Catégorie invalide'),
  query('status')
    .optional()
    .isIn(['draft', 'published', 'archived'])
    .withMessage('Statut invalide'),
  query('sortBy')
    .optional()
    .isIn(['createdAt', 'updatedAt', 'title', 'views', 'likes', 'publishedAt'])
    .withMessage('Champ de tri invalide'),
  query('sortOrder')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('Ordre de tri invalide')
];

// Routes
router.get('/', queryValidation, getArticles);
router.get('/:id', articleIdValidation, getArticleById);
router.post('/', authenticate, createArticleValidation, createArticle);
router.put('/:id', authenticate, articleIdValidation, updateArticleValidation, updateArticle);
router.delete('/:id', authenticate, articleIdValidation, deleteArticle);
router.post('/:id/like', authenticate, articleIdValidation, likeArticle);

module.exports = router;
