import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Paper,
} from '@mui/material';
import {
  TrendingUp,
  People,
  Article,
  Speed,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { articleService } from '../services/articleService';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const { data: articlesData, isLoading } = useQuery({
    queryKey: ['articles', 'featured'],
    queryFn: () => articleService.getArticles({ 
      status: 'published', 
      limit: 6,
      sortBy: 'views',
      sortOrder: 'desc'
    }),
  });

  const features = [
    {
      icon: <Speed sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Performance',
      description: 'Application optimisée pour des performances maximales',
    },
    {
      icon: <People sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Collaboration',
      description: 'Travaillez en équipe avec des outils modernes',
    },
    {
      icon: <Article sx={{ fontSize: 40, color: 'primary.main' }} />,
      description: 'Gérez vos contenus facilement',
    },
    {
      icon: <TrendingUp sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Analytics',
      description: 'Suivez vos performances en temps réel',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Paper
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          color: 'white',
          py: 8,
          mb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Box textAlign="center">
            <Typography variant="h2" component="h1" gutterBottom>
              Projet Web Dynamique
            </Typography>
            <Typography variant="h5" component="p" sx={{ mb: 4, opacity: 0.9 }}>
              Une application web moderne avec React, Node.js et TypeScript
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                sx={{ bgcolor: 'white', color: 'primary.main' }}
                onClick={() => navigate('/articles')}
              >
                Voir les articles
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{ borderColor: 'white', color: 'white' }}
                onClick={() => navigate('/register')}
              >
                Commencer
              </Button>
            </Box>
          </Box>
        </Container>
      </Paper>

      <Container maxWidth="lg">
        {/* Features Section */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h3" component="h2" textAlign="center" gutterBottom>
            Fonctionnalités
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                  <CardContent>
                    <Box sx={{ mb: 2 }}>
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Articles Section */}
        <Box sx={{ mb: 8 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="h3" component="h2">
              Articles populaires
            </Typography>
            <Button
              variant="outlined"
              onClick={() => navigate('/articles')}
            >
              Voir tous les articles
            </Button>
          </Box>

          {isLoading ? (
            <Typography>Chargement...</Typography>
          ) : (
            <Grid container spacing={3}>
              {articlesData?.articles.slice(0, 3).map((article) => (
                <Grid item xs={12} md={4} key={article._id}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    {article.featuredImage && (
                      <Box
                        component="img"
                        src={article.featuredImage}
                        alt={article.title}
                        sx={{
                          width: '100%',
                          height: 200,
                          objectFit: 'cover',
                        }}
                      />
                    )}
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                        <Chip
                          label={article.category}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                        {article.isFeatured && (
                          <Chip
                            label="Mis en avant"
                            size="small"
                            color="secondary"
                          />
                        )}
                      </Box>
                      <Typography variant="h6" component="h3" gutterBottom>
                        {article.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" paragraph>
                        {article.excerpt}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 2, color: 'text.secondary' }}>
                        <Typography variant="caption">
                          Par {article.author.firstName} {article.author.lastName}
                        </Typography>
                        <Typography variant="caption">
                          {article.views} vues
                        </Typography>
                        <Typography variant="caption">
                          {article.likes} likes
                        </Typography>
                      </Box>
                    </CardContent>
                    <CardActions>
                      <Button
                        size="small"
                        onClick={() => navigate(`/articles/${article._id}`)}
                      >
                        Lire la suite
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
