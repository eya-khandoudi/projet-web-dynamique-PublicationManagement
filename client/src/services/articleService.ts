import { apiService } from './api';
import { Article, PaginationData } from '../types';

interface ArticlesResponse {
  articles: Article[];
  pagination: PaginationData;
}

interface CreateArticleData {
  title: string;
  content: string;
  excerpt: string;
  category: string;
  tags?: string[];
  featuredImage?: string;
  status?: 'draft' | 'published' | 'archived';
}

interface UpdateArticleData extends Partial<CreateArticleData> {
  isFeatured?: boolean;
}

interface ArticlesParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export const articleService = {
  async getArticles(params: ArticlesParams = {}): Promise<ArticlesResponse> {
    const queryParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, value.toString());
      }
    });

    const url = `/articles${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<ArticlesResponse>(url);
  },

  async getArticleById(id: string): Promise<{ article: Article }> {
    return apiService.get<{ article: Article }>(`/articles/${id}`);
  },

  async createArticle(articleData: CreateArticleData): Promise<{ article: Article }> {
    return apiService.post<{ article: Article }>('/articles', articleData);
  },

  async updateArticle(id: string, articleData: UpdateArticleData): Promise<{ article: Article }> {
    return apiService.put<{ article: Article }>(`/articles/${id}`, articleData);
  },

  async deleteArticle(id: string): Promise<void> {
    return apiService.delete<void>(`/articles/${id}`);
  },

  async likeArticle(id: string): Promise<{ likes: number }> {
    return apiService.post<{ likes: number }>(`/articles/${id}/like`);
  },
};
