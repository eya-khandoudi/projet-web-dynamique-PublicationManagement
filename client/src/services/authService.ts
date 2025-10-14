import { apiService } from './api';
import { User, RegisterData, LoginData } from '../types';

interface LoginResponse {
  user: User;
  token: string;
}

interface RegisterResponse {
  user: User;
  token: string;
}

export const authService = {
  async login(credentials: LoginData): Promise<LoginResponse> {
    return apiService.post<LoginResponse>('/auth/login', credentials);
  },

  async register(userData: RegisterData): Promise<RegisterResponse> {
    return apiService.post<RegisterResponse>('/auth/register', userData);
  },

  async getProfile(): Promise<User> {
    return apiService.get<User>('/auth/profile');
  },

  async updateProfile(userData: Partial<User>): Promise<{ user: User }> {
    return apiService.put<{ user: User }>('/auth/profile', userData);
  },
};
