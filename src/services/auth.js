/**
 * Authentication Service
 * Handles user login, logout, and session management
 */

import directus from './directus';
import { readMe } from '@directus/sdk';

export const authService = {
  /**
   * Login with email and password
   */
  async login(email, password) {
    try {
      const response = await directus.login(email, password);

      if (response.access_token) {
        // Store token
        localStorage.setItem('directus_token', response.access_token);
        if (response.refresh_token) {
          localStorage.setItem('directus_refresh_token', response.refresh_token);
        }

        // Get user details
        const user = await directus.request(
          readMe({
            fields: ['*', 'role.name', 'role.id']
          })
        );

        // Store user info
        localStorage.setItem('user', JSON.stringify(user));

        return {
          success: true,
          user,
          token: response.access_token
        };
      }

      return {
        success: false,
        error: 'Invalid response from server'
      };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: error.response?.data?.errors?.[0]?.message || 'Login failed'
      };
    }
  },

  /**
   * Register new user
   */
  async register(userData) {
    try {
      const response = await directus.request(
        createUser({
          first_name: userData.firstName,
          last_name: userData.lastName,
          email: userData.email,
          password: userData.password,
          role: userData.role || 'client' // Default role
        })
      );

      return {
        success: true,
        user: response
      };
    } catch (error) {
      console.error('Registration error:', error);
      return {
        success: false,
        error: error.response?.data?.errors?.[0]?.message || 'Registration failed'
      };
    }
  },

  /**
   * Logout current user
   */
  async logout() {
    try {
      await directus.logout();
      localStorage.removeItem('directus_token');
      localStorage.removeItem('directus_refresh_token');
      localStorage.removeItem('user');
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      // Clear local storage even if API call fails
      localStorage.removeItem('directus_token');
      localStorage.removeItem('directus_refresh_token');
      localStorage.removeItem('user');
      return { success: true };
    }
  },

  /**
   * Get current user from localStorage
   */
  getCurrentUser() {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated() {
    const token = localStorage.getItem('directus_token');
    const user = this.getCurrentUser();
    return !!(token && user);
  },

  /**
   * Get user role
   */
  getUserRole() {
    const user = this.getCurrentUser();
    return user?.role?.name || null;
  },

  /**
   * Refresh access token
   */
  async refreshToken() {
    try {
      const refreshToken = localStorage.getItem('directus_refresh_token');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await directus.refresh();
      if (response.access_token) {
        localStorage.setItem('directus_token', response.access_token);
        return { success: true, token: response.access_token };
      }

      return { success: false, error: 'Failed to refresh token' };
    } catch (error) {
      console.error('Token refresh error:', error);
      return { success: false, error: error.message };
    }
  }
};

export default authService;
