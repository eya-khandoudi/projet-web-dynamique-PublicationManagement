const express = require('express');
const { body, param } = require('express-validator');
const { getUsers, getUserById, updateUser, deleteUser } = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Validation pour la mise à jour d'un utilisateur
const updateUserValidation = [
  body('firstName')
    .optional()
    .isLength({ max: 50 })
    .withMessage('Le prénom ne peut pas dépasser 50 caractères'),
  body('lastName')
    .optional()
    .isLength({ max: 50 })
    .withMessage('Le nom ne peut pas dépasser 50 caractères'),
  body('role')
    .optional()
    .isIn(['user', 'admin', 'moderator'])
    .withMessage('Le rôle doit être user, admin ou moderator'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive doit être un booléen')
];

// Validation pour l'ID utilisateur
const userIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('ID utilisateur invalide')
];

// Routes
router.get('/', authenticate, authorize('admin', 'moderator'), getUsers);
router.get('/:id', authenticate, userIdValidation, getUserById);
router.put('/:id', authenticate, authorize('admin'), updateUserValidation, updateUser);
router.delete('/:id', authenticate, authorize('admin'), userIdValidation, deleteUser);

module.exports = router;
