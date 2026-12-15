import api from './api';
import type { OAuthProvider, TokenResponse, UserResponse } from '../types/user';

export async function loginApi(
  email: string,
  password: string,
): Promise<TokenResponse> {
  const formData = new URLSearchParams();
  formData.append('username', email);
  formData.append('password', password);
  const response = await api.post<TokenResponse>(
    '/auth/login',
    formData,
    { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } },
  );
  return response.data;
}

export async function registerApi(
  email: string,
  password: string,
  fullName: string,
): Promise<TokenResponse> {
  const response = await api.post<TokenResponse>(
    '/auth/register',
    { email, password, full_name: fullName },
  );
  return response.data;
}

export async function refreshTokenApi(
  refreshToken: string,
): Promise<TokenResponse> {
  const response = await api.post<TokenResponse>('/auth/refresh', {
    refresh_token: refreshToken,
  });
  return response.data;
}

export async function getMeApi(): Promise<UserResponse> {
  const response = await api.get<UserResponse>('/auth/me');
  return response.data;
}

export async function logoutApi(refreshToken: string | null): Promise<void> {
  await api.post('/auth/logout', refreshToken ? { refresh_token: refreshToken } : {});
}

export async function exchangeOAuthCodeApi(
  provider: OAuthProvider,
  code: string,
): Promise<TokenResponse> {
  const response = await api.get<TokenResponse>(`/auth/oauth/${provider}/callback`, {
    params: { code },
  });
  return response.data;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export function getGoogleOAuthUrl(): string {
  return `${API_BASE_URL}/auth/oauth/google`;
}

export function getMicrosoftOAuthUrl(): string {
  return `${API_BASE_URL}/auth/oauth/microsoft`;
}
