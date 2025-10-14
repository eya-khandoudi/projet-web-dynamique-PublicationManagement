import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import Article, { IArticle } from '../models/Article';
import { AuthRequest } from '../middleware/auth';

// Obtenir tous les articles
export const getArticles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;
    const category = req.query.category as string;
    const status = req.query.status as string;
    const sortBy = req.query.sortBy as string || 'createdAt';
    const sortOrder = req.query.sortOrder as string || 'desc';

    const query: any = {};

    // Filtre par recherche
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } }
      ];
    }

    // Filtre par catégorie
    if (category) {
      query.category = category;
    }

    // Filtre par statut
    if (status) {
      query.status = status;
    }

    const skip = (page - 1) * limit;
    const sort: any = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const articles = await Article.find(query)
      .populate('author', 'username firstName lastName avatar')
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const total = await Article.countDocuments(query);

    res.json({
      success: true,
      data: {
        articles,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// Obtenir un article par ID
export const getArticleById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const article = await Article.findById(req.params.id)
      .populate('author', 'username firstName lastName avatar');

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article non trouvé'
      });
    }

    // Incrémenter le nombre de vues
    article.views += 1;
    await article.save();

    res.json({
      success: true,
      data: { article }
    });
  } catch (error) {
    next(error);
  }
};

// Créer un article
export const createArticle = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Données invalides',
        errors: errors.array()
      });
    }

    const { title, content, excerpt, category, tags, featuredImage, status } = req.body;

    const article = new Article({
      title,
      content,
      excerpt,
      author: req.user!._id,
      category,
      tags: tags || [],
      featuredImage,
      status: status || 'draft'
    });

    await article.save();
    await article.populate('author', 'username firstName lastName avatar');

    res.status(201).json({
      success: true,
      message: 'Article créé avec succès',
      data: { article }
    });
  } catch (error) {
    next(error);
  }
};

// Mettre à jour un article
export const updateArticle = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Données invalides',
        errors: errors.array()
      });
    }

    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article non trouvé'
      });
    }

    // Vérifier si l'utilisateur est l'auteur ou un admin
    if (article.author.toString() !== req.user!._id.toString() && req.user!.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Accès refusé'
      });
    }

    const { title, content, excerpt, category, tags, featuredImage, status, isFeatured } = req.body;

    // Mettre à jour les champs
    if (title) article.title = title;
    if (content) article.content = content;
    if (excerpt) article.excerpt = excerpt;
    if (category) article.category = category;
    if (tags) article.tags = tags;
    if (featuredImage !== undefined) article.featuredImage = featuredImage;
    if (status) article.status = status;
    if (typeof isFeatured === 'boolean') article.isFeatured = isFeatured;

    await article.save();
    await article.populate('author', 'username firstName lastName avatar');

    res.json({
      success: true,
      message: 'Article mis à jour avec succès',
      data: { article }
    });
  } catch (error) {
    next(error);
  }
};

// Supprimer un article
export const deleteArticle = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article non trouvé'
      });
    }

    // Vérifier si l'utilisateur est l'auteur ou un admin
    if (article.author.toString() !== req.user!._id.toString() && req.user!.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Accès refusé'
      });
    }

    await Article.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Article supprimé avec succès'
    });
  } catch (error) {
    next(error);
  }
};

// Liker un article
export const likeArticle = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article non trouvé'
      });
    }

    article.likes += 1;
    await article.save();

    res.json({
      success: true,
      message: 'Article liké avec succès',
      data: { likes: article.likes }
    });
  } catch (error) {
    next(error);
  }
};
