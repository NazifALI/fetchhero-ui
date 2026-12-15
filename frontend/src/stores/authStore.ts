import { create } from 'zustand';
import type { TokenResponse, User } from '../types/user';
import {
  getMeApi,
  loginApi,
  logoutApi,
  refreshTokenApi,
  registerApi,
} from '../services/authApi';

const ACCESS_TOKEN_KEY = 'fetchhero_access_token';
const REFRESH_TOKEN_KEY = 'fetchhero_refresh_token';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string) => Promise<void>;
  logout: () => void;
  refreshAccessToken: () => Promise<void>;
  completeTokenLogin: (tokens: TokenResponse) => Promise<void>;
  loadFromStorage: () => void;
  fetchUser: () => Promise<void>;
  setUser: (user: User) => void;
}

const _initAccessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
const _initRefreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);

function persistTokens(tokens: TokenResponse) {
  localStorage.setItem(ACCESS_TOKEN_KEY, tokens.access_token);
  localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh_token);
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: _initAccessToken,
  refreshToken: _initRefreshToken,
  isAuthenticated: !!_initAccessToken,
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      const tokens = await loginApi(email, password);
      await get().completeTokenLogin(tokens);
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  register: async (email: string, password: string, fullName: string) => {
    set({ isLoading: true });
    try {
      const tokens = await registerApi(email, password, fullName);
      await get().completeTokenLogin(tokens);
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: () => {
    const refreshToken = get().refreshToken;
    logoutApi(refreshToken).catch(() => {});
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
    });
    window.location.href = '/';
  },

  refreshAccessToken: async () => {
    const token = get().refreshToken;
    if (!token) throw new Error('No refresh token');
    const tokens = await refreshTokenApi(token);
    persistTokens(tokens);
    set({
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      isAuthenticated: true,
    });
  },

  completeTokenLogin: async (tokens: TokenResponse) => {
    persistTokens(tokens);
    set({
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      isAuthenticated: true,
    });
    await get().fetchUser();
  },

  loadFromStorage: () => {
    const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
    const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
    if (accessToken) {
      set({
        accessToken,
        refreshToken,
        isAuthenticated: true,
      });
    } else {
      set({
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
      });
    }
  },

  fetchUser: async () => {
    set({ isLoading: true });
    try {
      const user = await getMeApi();
      set({
        user: {
          id: user.id,
          email: user.email,
          name: user.full_name,
          createdAt: user.created_at,
          updatedAt: user.updated_at ?? '',
        },
        isLoading: false,
      });
    } catch {
      set({ isLoading: false });
    }
  },

  setUser: (user: User) => set({ user }),
}));
