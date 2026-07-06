import { create } from 'zustand';
import { login as apiLogin, register as apiRegister, getMe } from '../api/authService';

const TOKEN_KEY = 'ecomus_token';
const USER_KEY  = 'ecomus_user';

const useAuthStore = create((set, get) => ({
  token: localStorage.getItem(TOKEN_KEY) || null,
  user:  (() => { try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; } })(),
  isLoading: false,
  error: null,

  initialize: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return;
    try {
      const res  = await getMe();
      // Response shape: { success, user: {...} }
      const user = res.user || res.data?.user;
      set({ user });
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch {
      get().logout();
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const res   = await apiLogin(email, password);
      const token = res.data?.token;
      const user  = res.data?.user;
      if (!token) throw new Error('No token received');
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      set({ token, user, isLoading: false });
      return { success: true };
    } catch (err) {
      const status  = err.response?.status;
      const message = status === 500
        ? 'Server error — please try again in a moment.'
        : err.response?.data?.message || 'Invalid email or password.';
      set({ isLoading: false, error: message });
      return { success: false, message };
    }
  },

  register: async (email, password, role = 'USER') => {
    set({ isLoading: true, error: null });
    try {
      const regRes = await apiRegister(email, password, role);
      if (!regRes.success) throw new Error(regRes.message || 'Registration failed');

      // Register succeeds but returns no token — auto-login to get one
      try {
        const loginRes = await apiLogin(email, password);
        const token = loginRes.data?.token;
        const user  = loginRes.data?.user;
        if (token) {
          localStorage.setItem(TOKEN_KEY, token);
          localStorage.setItem(USER_KEY, JSON.stringify(user));
          set({ token, user, isLoading: false });
          return { success: true };
        }
      } catch {
        // Login after register failed (server-side issue) — still treat register as success
        // Store the user from register response so UI knows who they are
        const user = regRes.data?.user || null;
        if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
        set({ user, isLoading: false });
        return { success: true, loginPending: true };
      }

      set({ isLoading: false });
      return { success: true };
    } catch (err) {
      const status  = err.response?.status;
      const message = status === 500
        ? 'Server error — please try again in a moment.'
        : err.response?.data?.message || 'Registration failed. Please try again.';
      set({ isLoading: false, error: message });
      return { success: false, message };
    }
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    set({ token: null, user: null, error: null });
  },

  clearError: () => set({ error: null }),
  isAuthenticated: () => !!get().token,
}));

export default useAuthStore;
