import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Paper,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { articleService } from '../services/articleService';

const CreateArticle: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    category: '',
    tags: [] as string[],
    featuredImage: '',
    status: 'draft' as 'draft' | 'published' | 'archived',
  });
  const [tagInput, setTagInput] = useState('');
  const [error, setError] = useState('');

  const createArticleMutation = useMutation({
    mutationFn: articleService.createArticle,
    onSuccess: (data) => {
      navigate(`/articles/${data.article._id}`);
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Erreur lors de la création de l\'article');
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSelectChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()],
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.content || !formData.excerpt || !formData.category) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    createArticleMutation.mutate(formData);
  };

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error">
          Vous devez être connecté pour créer un article
        </Alert>
      </Container>
    );
  }

  const categories = [
    'technologie',
    'sport',
    'politique',
    'culture',
    'santé',
    'voyage',
    'cuisine',
    'autre',
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Créer un article
      </Typography>

      <Paper sx={{ p: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Titre"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label="Extrait"
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            multiline
            rows={3}
            required
            sx={{ mb: 3 }}
            helperText="Résumé court de l'article (max 500 caractères)"
          />

          <TextField
            fullWidth
            label="Contenu"
            name="content"
            value={formData.content}
            onChange={handleChange}
            multiline
            rows={10}
            required
            sx={{ mb: 3 }}
            helperText="Contenu principal de l'article (min 50 caractères)"
          />

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Catégorie</InputLabel>
            <Select
              name="category"
              value={formData.category}
              onChange={handleSelectChange}
              label="Catégorie"
              required
            >
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Tags
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <TextField
                label="Ajouter un tag"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
                size="small"
              />
              <Button
                variant="outlined"
                onClick={handleAddTag}
                disabled={!tagInput.trim()}
              >
                Ajouter
              </Button>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {formData.tags.map((tag, index) => (
                <Chip
                  key={index}
                  label={tag}
                  onDelete={() => handleRemoveTag(tag)}
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Box>
          </Box>

          <TextField
            fullWidth
            label="Image mise en avant (URL)"
            name="featuredImage"
            value={formData.featuredImage}
            onChange={handleChange}
            sx={{ mb: 3 }}
            helperText="URL de l'image à afficher en en-tête de l'article"
          />

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Statut</InputLabel>
            <Select
              name="status"
              value={formData.status}
              onChange={handleSelectChange}
              label="Statut"
            >
              <MenuItem value="draft">Brouillon</MenuItem>
              <MenuItem value="published">Publié</MenuItem>
              <MenuItem value="archived">Archivé</MenuItem>
            </Select>
          </FormControl>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              onClick={() => navigate('/dashboard')}
              disabled={createArticleMutation.isPending}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={createArticleMutation.isPending}
            >
              {createArticleMutation.isPending ? (
                <CircularProgress size={24} />
              ) : (
                'Créer l\'article'
              )}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default CreateArticle;
