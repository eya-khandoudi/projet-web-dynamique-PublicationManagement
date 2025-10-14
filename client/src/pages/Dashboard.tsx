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
  CircularProgress,
} from '@mui/material';
import {
  Article,
  Visibility,
  ThumbUp,
  Add,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { articleService } from '../services/articleService';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data: articlesData, isLoading } = useQuery({
    queryKey: ['articles', 'user'],
    queryFn: () => articleService.getArticles({ 
      status: 'published', 
      limit: 6,
      sortBy: 'createdAt',
      sortOrder: 'desc'
    }),
  });

  const stats = [
    {
      title: 'Articles publiés',
      value: articlesData?.articles.length || 0,
      icon: <Article sx={{ fontSize: 40, color: 'primary.main' }} />,
    },
    {
      title: 'Vues totales',
      value: articlesData?.articles.reduce((sum, article) => sum + article.views, 0) || 0,
      icon: <Visibility sx={{ fontSize: 40, color: 'primary.main' }} />,
    },
    {
      title: 'Likes totales',
      value: articlesData?.articles.reduce((sum, article) => sum + article.likes, 0) || 0,
      icon: <ThumbUp sx={{ fontSize: 40, color: 'primary.main' }} />,
    },
  ];

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Accès refusé
        </Typography>
        <Typography>
          Vous devez être connecté pour accéder au tableau de bord.
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Tableau de bord
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Bienvenue, {user.firstName} {user.lastName} !
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  {stat.icon}
                  <Typography variant="h4" component="div" sx={{ ml: 2 }}>
                    {stat.value}
                  </Typography>
                </Box>
                <Typography variant="h6" color="text.secondary">
                  {stat.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Actions */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h5" gutterBottom>
          Actions rapides
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate('/create-article')}
          >
            Créer un article
          </Button>
          <Button
            variant="outlined"
            onClick={() => navigate('/articles')}
          >
            Voir tous les articles
          </Button>
          <Button
            variant="outlined"
            onClick={() => navigate('/profile')}
          >
            Modifier le profil
          </Button>
        </Box>
      </Paper>

      {/* Recent Articles */}
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5">
            Articles récents
          </Typography>
          <Button
            variant="outlined"
            onClick={() => navigate('/articles')}
          >
            Voir tous
          </Button>
        </Box>

        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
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
  );
};

export default Dashboard;
