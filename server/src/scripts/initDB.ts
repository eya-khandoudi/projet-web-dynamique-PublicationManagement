import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import Article from '../models/Article';

// Charger les variables d'environnement
dotenv.config();

const initDatabase = async () => {
  try {
    // Connexion à MongoDB
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/projet-web-dynamique';
    await mongoose.connect(mongoURI);
    console.log('✅ Connexion à MongoDB réussie');

    // Supprimer les données existantes
    await User.deleteMany({});
    await Article.deleteMany({});
    console.log('🗑️ Anciennes données supprimées');

    // Créer un utilisateur administrateur
    const adminUser = new User({
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin'
    });
    await adminUser.save();
    console.log('👤 Utilisateur administrateur créé');

    // Créer un utilisateur normal
    const normalUser = new User({
      username: 'john_doe',
      email: 'john@example.com',
      password: 'password123',
      firstName: 'John',
      lastName: 'Doe',
      role: 'user'
    });
    await normalUser.save();
    console.log('👤 Utilisateur normal créé');

    // Créer des articles de démonstration
    const articles = [
      {
        title: 'Bienvenue dans notre projet web dynamique',
        content: 'Ceci est un article de démonstration pour montrer les fonctionnalités de notre application web dynamique. L\'application utilise React pour le frontend, Node.js et Express pour le backend, et MongoDB pour la base de données.',
        excerpt: 'Découvrez les fonctionnalités de notre application web moderne avec React, Node.js et MongoDB.',
        author: normalUser._id,
        category: 'technologie',
        tags: ['react', 'nodejs', 'mongodb', 'typescript'],
        status: 'published',
        isFeatured: true,
        publishedAt: new Date()
      },
      {
        title: 'Guide de développement avec TypeScript',
        content: 'TypeScript apporte un typage statique à JavaScript, ce qui améliore la productivité des développeurs et réduit les erreurs. Dans ce guide, nous explorerons les meilleures pratiques pour utiliser TypeScript dans un projet React.',
        excerpt: 'Apprenez les bonnes pratiques pour développer avec TypeScript et React.',
        author: adminUser._id,
        category: 'technologie',
        tags: ['typescript', 'react', 'développement'],
        status: 'published',
        publishedAt: new Date()
      },
      {
        title: 'Architecture des applications web modernes',
        content: 'Les applications web modernes nécessitent une architecture solide pour être maintenables et évolutives. Nous examinerons les patterns d\'architecture les plus courants et leurs avantages.',
        excerpt: 'Explorez les différentes architectures pour les applications web modernes.',
        author: normalUser._id,
        category: 'technologie',
        tags: ['architecture', 'web', 'patterns'],
        status: 'published',
        publishedAt: new Date()
      },
      {
        title: 'MongoDB : Base de données NoSQL performante',
        content: 'MongoDB est une base de données NoSQL qui stocke les données sous forme de documents JSON. Elle offre flexibilité et performance pour les applications web modernes.',
        excerpt: 'Découvrez les avantages de MongoDB pour vos applications web.',
        author: adminUser._id,
        category: 'technologie',
        tags: ['mongodb', 'nosql', 'base-de-données'],
        status: 'published',
        publishedAt: new Date()
      }
    ];

    for (const articleData of articles) {
      const article = new Article(articleData);
      await article.save();
    }
    console.log(`📰 ${articles.length} articles créés`);

    console.log('\n🎉 Base de données initialisée avec succès !');
    console.log('\n📋 Comptes de test créés :');
    console.log('👑 Admin: admin@example.com / admin123');
    console.log('👤 User: john@example.com / password123');
    console.log('\n🌐 Vous pouvez maintenant démarrer l\'application avec: npm run dev');

  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation de la base de données:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Connexion à MongoDB fermée');
  }
};

// Exécuter l'initialisation
initDatabase();
