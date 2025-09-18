// client/src/utils/avatarStorage.js
// Utility functions to manage user-specific avatars in localStorage

// Generate a user-specific key for storing avatar
const getAvatarKey = (userId) => {
  return `userAvatar_${userId}`;
};

// Save avatar for a specific user
export const saveAvatarToStorage = (userId, avatarData) => {
  try {
    const key = getAvatarKey(userId);
    localStorage.setItem(key, avatarData);
    return true;a
  } catch (error) {
    console.error('Error saving avatar to local storage:', error);
    return false;
  }
};

// Get avatar for a specific user
export const getAvatarFromStorage = (userId) => {
  try {
    const key = getAvatarKey(userId);
    return localStorage.getItem(key);
  } catch (error) {
    console.error('Error retrieving avatar from local storage:', error);
    return null;
  }
};

// Remove avatar for a specific user
export const removeAvatarFromStorage = (userId) => {
  try {
    const key = getAvatarKey(userId);
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing avatar from local storage:', error);
    return false;
  }
};

// Clear all avatars from storage (for debugging or cleanup)
export const clearAllAvatars = () => {
  try {
    // Get all keys from localStorage
    const keys = Object.keys(localStorage);
    
    // Filter and remove all avatar keys
    keys.forEach(key => {
      if (key.startsWith('userAvatar_')) {
        localStorage.removeItem(key);
      }
    });
    
    return true;
  } catch (error) {
    console.error('Error clearing all avatars from storage:', error);
    return false;
  }
};