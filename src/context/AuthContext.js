import React, { createContext, useContext, useState, useEffect } from 'react';
import { saveAuthState, getAuthState, saveUserData, getUserData, clearAuthData } from '../utils/storage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const restoreToken = async () => {
    try {
      const savedIsLoggedIn = await getAuthState();
      if (savedIsLoggedIn) {
        const savedUser = await getUserData();
        if (savedUser) {
          setUser(savedUser);
          setIsLoggedIn(true);
        }
      }
    } catch (error) {
      console.error('Error restoring token:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    restoreToken();
  }, []);

  const signIn = async (email, password) => {
    try {
      setLoading(true);
      const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: email.split('@')[0],
        title: 'Food Lover',
        bio: 'Exploring delicious food',
        avatar: undefined,
      };

      await saveUserData(newUser);
      await saveAuthState(true);

      setUser(newUser);
      setIsLoggedIn(true);
    } catch (error) {
      console.error('Error signing in:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email, password, name) => {
    try {
      setLoading(true);
      const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        title: 'Food Lover',
        bio: 'Exploring delicious food',
        avatar: undefined,
      };

      await saveUserData(newUser);
      await saveAuthState(true);

      setUser(newUser);
      setIsLoggedIn(true);
    } catch (error) {
      console.error('Error signing up:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setLoading(true);
      await clearAuthData();
      setUser(null);
      setIsLoggedIn(false);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updates) => {
    try {
      setLoading(true);
      if (user) {
        const updatedUser = { ...user, ...updates };
        await saveUserData(updatedUser);
        setUser(updatedUser);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    isLoggedIn,
    user,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
    restoreToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
