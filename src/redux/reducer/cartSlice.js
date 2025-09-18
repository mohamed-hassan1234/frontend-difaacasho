// cartSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Load cart from localStorage
const loadCartFromStorage = () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.id) {
      const cartData = localStorage.getItem(`cart_${user.id}`);
      return cartData ? JSON.parse(cartData) : [];
    }
    return [];
  } catch (error) {
    console.error("Error loading cart from storage:", error);
    return [];
  }
};

// Save cart to localStorage
const saveCartToStorage = (cartItems, userId) => {
  try {
    localStorage.setItem(`cart_${userId}`, JSON.stringify(cartItems));
  } catch (error) {
    console.error("Error saving cart to storage:", error);
  }
};

const initialState = {
  items: loadCartFromStorage(),
  loading: false,
  error: null,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(
        (item) => item._id === action.payload._id
      );
      
      if (existingItem) {
        existingItem.quantity += action.payload.quantity || 1;
      } else {
        state.items.push({ ...action.payload, quantity: action.payload.quantity || 1 });
      }
      
      // Save to localStorage if user is logged in
      const user = JSON.parse(localStorage.getItem("user"));
      if (user && user.id) {
        saveCartToStorage(state.items, user.id);
      }
    },
    
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item._id !== action.payload);
      
      const user = JSON.parse(localStorage.getItem("user"));
      if (user && user.id) {
        saveCartToStorage(state.items, user.id);
      }
    },
    
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item._id === id);
      
      if (item) {
        item.quantity = quantity;
        if (item.quantity <= 0) {
          state.items = state.items.filter(item => item._id !== id);
        }
      }
      
      const user = JSON.parse(localStorage.getItem("user"));
      if (user && user.id) {
        saveCartToStorage(state.items, user.id);
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      
      const user = JSON.parse(localStorage.getItem("user"));
      if (user && user.id) {
        localStorage.removeItem(`cart_${user.id}`);
      }
    },
    
    // Load user-specific cart when user logs in
    loadUserCart: (state) => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (user && user.id) {
        state.items = loadCartFromStorage();
      } else {
        state.items = [];
      }
    },
  },
});

export const { 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  clearCart, 
  loadUserCart 
} = cartSlice.actions;

export default cartSlice.reducer;