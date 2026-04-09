import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id: string;
  email: string;
  name: string;
  title?: string;
  bio?: string;
  avatar?: string;
}

const STORAGE_KEYS = {
  IS_LOGGED_IN: 'isLoggedIn',
  USER_DATA: 'userData',
  AUTH_TOKEN: 'authToken',
};

export async function saveAuthState(isLoggedIn: boolean): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.IS_LOGGED_IN, JSON.stringify(isLoggedIn));
  } catch (error) {
    console.error('Error saving auth state:', error);
  }
}

export async function getAuthState(): Promise<boolean> {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.IS_LOGGED_IN);
    return value ? JSON.parse(value) : false;
  } catch (error) {
    console.error('Error getting auth state:', error);
    return false;
  }
}

export async function saveUserData(user: User): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
  } catch (error) {
    console.error('Error saving user data:', error);
  }
}

export async function getUserData(): Promise<User | null> {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
}

export async function clearAuthData(): Promise<void> {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.IS_LOGGED_IN,
      STORAGE_KEYS.USER_DATA,
      STORAGE_KEYS.AUTH_TOKEN,
    ]);
  } catch (error) {
    console.error('Error clearing auth data:', error);
  }
}
