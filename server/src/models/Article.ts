import mongoose, { Document, Schema } from 'mongoose';

export interface IArticle extends Document {
  _id: string;
  title: string;
  content: string;
  excerpt: string;
  author: mongoose.Types.ObjectId;
  category: string;
  tags: string[];
  featuredImage?: string;
  status: 'draft' | 'published' | 'archived';
  views: number;
  likes: number;
  isFeatured: boolean;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ArticleSchema = new Schema<IArticle>({
  title: {
    type: String,
    required: [true, 'Le titre est requis'],
    trim: true,
    maxlength: [200, 'Le titre ne peut pas dépasser 200 caractères']
  },
  content: {
    type: String,
    required: [true, 'Le contenu est requis'],
    minlength: [50, 'Le contenu doit contenir au moins 50 caractères']
  },
  excerpt: {
    type: String,
    required: [true, 'L\'extrait est requis'],
    maxlength: [500, 'L\'extrait ne peut pas dépasser 500 caractères']
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'L\'auteur est requis']
  },
  category: {
    type: String,
    required: [true, 'La catégorie est requise'],
    enum: ['technologie', 'sport', 'politique', 'culture', 'santé', 'voyage', 'cuisine', 'autre']
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  featuredImage: {
    type: String,
    default: null
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  views: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  publishedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Index pour améliorer les performances
ArticleSchema.index({ title: 'text', content: 'text', excerpt: 'text' });
ArticleSchema.index({ author: 1 });
ArticleSchema.index({ category: 1 });
ArticleSchema.index({ status: 1 });
ArticleSchema.index({ publishedAt: -1 });
ArticleSchema.index({ views: -1 });
ArticleSchema.index({ likes: -1 });

// Middleware pour définir publishedAt lors de la publication
ArticleSchema.pre('save', function(next) {
  if (this.isModified('status') && this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

// Méthode virtuelle pour le nom complet de l'auteur
ArticleSchema.virtual('authorName', {
  ref: 'User',
  localField: 'author',
  foreignField: '_id',
  justOne: true
});

export default mongoose.model<IArticle>('Article', ArticleSchema);
