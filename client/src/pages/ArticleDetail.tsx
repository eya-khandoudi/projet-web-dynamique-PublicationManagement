import React from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Chip,
  Button,
  CircularProgress,
  Alert,
  Divider,
  Avatar,
} from '@mui/material';
import {
  ThumbUp,
  Visibility,
  ArrowBack,
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { articleService } from '../services/articleService';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: articleData, isLoading, error } = useQuery({
    queryKey: ['article', id],
    queryFn: () => articleService.getArticleById(id!),
    enabled: !!id,
  });

  const likeMutation = useMutation({
    mutationFn: () => articleService.likeArticle(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['article', id] });
    },
  });

  const handleLike = () => {
    likeMutation.mutate();
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error || !articleData) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error">
          Article non trouvé
        </Alert>
      </Container>
    );
  }

  const article = articleData.article;

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate(-1)}
        sx={{ mb: 3 }}
      >
        Retour
      </Button>

      <Card>
        {article.featuredImage && (
          <Box
            component="img"
            src={article.featuredImage}
            alt={article.title}
            sx={{
              width: '100%',
              height: 400,
              objectFit: 'cover',
            }}
          />
        )}
        
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
            <Chip
              label={article.category}
              color="primary"
              variant="outlined"
            />
            {article.isFeatured && (
              <Chip
                label="Mis en avant"
                color="secondary"
              />
            )}
            <Chip
              label={article.status}
              color={article.status === 'published' ? 'success' : 'default'}
            />
          </Box>

          <Typography variant="h3" component="h1" gutterBottom>
            {article.title}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Avatar
              src={article.author.avatar}
              sx={{ width: 40, height: 40 }}
            >
              {article.author.firstName[0]}{article.author.lastName[0]}
            </Avatar>
            <Box>
              <Typography variant="subtitle1">
                {article.author.firstName} {article.author.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {new Date(article.createdAt).toLocaleDateString('fr-FR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ mb: 3 }} />

          <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
            {article.content}
          </Typography>

          {article.tags.length > 0 && (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom>
                Tags
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {article.tags.map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    variant="outlined"
                    size="small"
                  />
                ))}
              </Box>
            </Box>
          )}

          <Divider sx={{ my: 4 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Visibility />
                <Typography variant="body2" color="text.secondary">
                  {article.views} vues
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <ThumbUp />
                <Typography variant="body2" color="text.secondary">
                  {article.likes} likes
                </Typography>
              </Box>
            </Box>
            
            <Button
              variant="contained"
              startIcon={<ThumbUp />}
              onClick={handleLike}
              disabled={likeMutation.isPending}
            >
              {likeMutation.isPending ? 'En cours...' : 'Liker'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default ArticleDetail;
