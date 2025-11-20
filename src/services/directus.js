/**
 * Directus API Client
 * Central configuration for all Directus API calls
 */

import { createDirectus, rest, authentication, realtime } from '@directus/sdk';

// API URL - change for production
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8055';

// Create Directus client with authentication and real-time support
const directus = createDirectus(API_URL)
  .with(rest())
  .with(authentication('json', { autoRefresh: true }))
  .with(realtime());

export default directus;

// Helper function to get current user
export async function getCurrentUser() {
  try {
    const user = await directus.request(
      readMe({
        fields: ['*', 'role.*']
      })
    );
    return user;
  } catch (error) {
    console.error('Error fetching current user:', error);
    return null;
  }
}

// Helper to check if user is authenticated
export function isAuthenticated() {
  const token = localStorage.getItem('directus_token');
  return !!token;
}
