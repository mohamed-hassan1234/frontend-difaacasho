import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://difasho-backend-1.onrender.com/api/user";

// Helper: get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  if (!token) return {};
  return { headers: { Authorization: `Bearer ${token}` } };
};

// Helper: Get user-specific cart key
const getCartKey = (userId) => `cart_${userId}`;

// Helper: Load user's cart from localStorage
export const loadUserCartFromStorage = (userId) => {
  try {
    if (!userId) return [];
    const cartData = localStorage.getItem(getCartKey(userId));
    return cartData ? JSON.parse(cartData) : [];
  } catch (error) {
    console.error("Error loading cart from storage:", error);
    return [];
  }
};

// Helper: Save user's cart to localStorage
export const saveUserCartToStorage = (userId, cartItems) => {
  try {
    if (!userId) return;
    localStorage.setItem(getCartKey(userId), JSON.stringify(cartItems));
  } catch (error) {
    console.error("Error saving cart to storage:", error);
  }
};

// Helper: Clear user's cart from localStorage
export const clearUserCartFromStorage = (userId) => {
  try {
    if (!userId) return;
    localStorage.removeItem(getCartKey(userId));
  } catch (error) {
    console.error("Error clearing cart from storage:", error);
  }
};

// Helper: Get anonymous cart key (for non-logged in users)
const getAnonymousCartKey = () => "anonymous_cart";

// Helper: Load anonymous cart from localStorage
export const loadAnonymousCartFromStorage = () => {
  try {
    const cartData = localStorage.getItem(getAnonymousCartKey());
    return cartData ? JSON.parse(cartData) : [];
  } catch (error) {
    console.error("Error loading anonymous cart from storage:", error);
    return [];
  }
};

// Helper: Save anonymous cart to localStorage
export const saveAnonymousCartToStorage = (cartItems) => {
  try {
    localStorage.setItem(getAnonymousCartKey(), JSON.stringify(cartItems));
  } catch (error) {
    console.error("Error saving anonymous cart to storage:", error);
  }
};

// Helper: Clear anonymous cart from localStorage
export const clearAnonymousCartFromStorage = () => {
  try {
    localStorage.removeItem(getAnonymousCartKey());
  } catch (error) {
    console.error("Error clearing anonymous cart from storage:", error);
  }
};

// ===== Async Thunks =====

// Login user
export const loginUser = createAsyncThunk(
  "user/loginUser",
  async (credentials, { rejectWithValue, dispatch, getState }) => {
    try {
      const { data } = await axios.post(`${API_URL}/login`, credentials);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("role", data.user.role);
      
      // Clear anonymous cart when user logs in
      clearAnonymousCartFromStorage();
      
      // Load user's cart from localStorage after successful login
      const userId = data.user.id || data.user._id;
      const cartItems = loadUserCartFromStorage(userId);
      dispatch(setCart(cartItems));
      
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);

// Register user - FIXED: Don't store auth data
export const registerUser = createAsyncThunk(
  "user/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      const backendUserData = {
        name: userData.name,
        email: userData.email,
        password: userData.password,
        phone: userData.phone || "",
      };
      console.log("Sending registration data:", backendUserData);
      
      const { data } = await axios.post(`${API_URL}/register`, backendUserData);
      
      // CRITICAL: Don't store any authentication data here
      // The backend should NOT return a token on registration
      return data;
    } catch (err) {
      console.error("Registration error:", err.response?.data);
      return rejectWithValue(err.response?.data?.message || "Registration failed");
    }
  }
);

// Fetch current user (from backend)
export const fetchUser = createAsyncThunk(
  "user/fetchUser",
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await axios.get(`${API_URL}/me`, getAuthHeaders());
      localStorage.setItem("user", JSON.stringify(data));
      if (data.role) localStorage.setItem("role", data.role);
      
      // Load user's cart from localStorage after fetching user data
      const userId = data.id || data._id;
      const cartItems = loadUserCartFromStorage(userId);
      dispatch(setCart(cartItems));
      
      return data;
    } catch (err) {
      // If unauthorized, clear localStorage
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");
        
        // Load anonymous cart when user is not authenticated
        const anonymousCart = loadAnonymousCartFromStorage();
        dispatch(setCart(anonymousCart));
      }
      return rejectWithValue(err.response?.data?.message || "Failed to fetch user");
    }
  }
);

// Update user
export const updateUser = createAsyncThunk(
  "user/updateUser",
  async (userData, { rejectWithValue }) => {
    try {
      if (!userData.id) return rejectWithValue("User ID is required for update");
      const { id, ...updateFields } = userData;
      const { data } = await axios.put(`${API_URL}/${id}`, updateFields, getAuthHeaders());
      localStorage.setItem("user", JSON.stringify(data.user));
      if (data.user.role) localStorage.setItem("role", data.user.role);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to update user");
    }
  }
);

// Delete user
export const deleteUser = createAsyncThunk(
  "user/deleteUser",
  async (userId, { rejectWithValue, dispatch }) => {
    try {
      if (!userId) return rejectWithValue("User ID is required for deletion");
      await axios.delete(`${API_URL}/${userId}`, getAuthHeaders());
      
      // Clear user's cart from localStorage
      clearUserCartFromStorage(userId);
      
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      
      // Clear cart state
      dispatch(clearCart());
      
      return userId;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to delete user");
    }
  }
);

// Logout user
export const logoutUser = createAsyncThunk(
  "user/logoutUser",
  async (_, { rejectWithValue, dispatch, getState }) => {
    try {
      const state = getState();
      const user = state.user.user;
      
      // Save cart to localStorage before logging out
      if (user) {
        const userId = user.id || user._id;
        saveUserCartToStorage(userId, state.user.cart);
      } else {
        // Save to anonymous cart if no user is logged in
        saveAnonymousCartToStorage(state.user.cart);
      }
      
      await axios.post(`${API_URL}/logout`, {}, getAuthHeaders());
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      
      // Keep cart state but mark as not authenticated
      dispatch(logoutWithoutClearingCart());
      
      return null;
    } catch (err) {
      // Even if API call fails, save cart and clear auth data
      const state = getState();
      const user = state.user.user;
      
      if (user) {
        const userId = user.id || user._id;
        saveUserCartToStorage(userId, state.user.cart);
      } else {
        saveAnonymousCartToStorage(state.user.cart);
      }
      
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      
      dispatch(logoutWithoutClearingCart());
      
      return rejectWithValue(err.response?.data?.message || "Logout failed");
    }
  }
);

// ===== Slice =====

// Initialize state from localStorage
const getInitialState = () => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user")) || null;
  const role = localStorage.getItem("role") || null;
  const isAuthenticated = !!token;
  
  // Load appropriate cart based on authentication status
  let cart = [];
  if (isAuthenticated && user) {
    const userId = user.id || user._id;
    cart = loadUserCartFromStorage(userId);
  } else {
    cart = loadAnonymousCartFromStorage();
  }
  
  return {
    user,
    token,
    role,
    loading: false,
    error: null,
    success: false,
    isAuthenticated,
    cart,
  };
};

const userSlice = createSlice({
  name: "user",
  initialState: getInitialState(),
  reducers: {
    clearError: (state) => { state.error = null; },
    clearSuccess: (state) => { state.success = false; },
    resetUserState: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      state.loading = false;
      state.error = null;
      state.success = false;
      state.isAuthenticated = false;
      state.cart = [];
      
      // Clear both user and anonymous carts
      if (state.user) {
        const userId = state.user.id || state.user._id;
        clearUserCartFromStorage(userId);
      }
      clearAnonymousCartFromStorage();
    },
    // Special reducer for logout that doesn't clear cart
    logoutWithoutClearingCart: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      state.isAuthenticated = false;
      // Note: cart is preserved
    },
    // Set cart from localStorage
    setCart: (state, action) => {
      state.cart = action.payload;
    },
    // Add item to cart and save to appropriate storage
    addToCart: (state, action) => {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += action.payload.quantity || 1;
      } else {
        state.cart.push({ 
          ...action.payload, 
          quantity: action.payload.quantity || 1,
          deliveryMethod: action.payload.deliveryMethod || "pickup",
          deliveryLocation: action.payload.deliveryLocation || ""
        });
      }
      
      // Save to appropriate storage
      if (state.user) {
        const userId = state.user.id || state.user._id;
        saveUserCartToStorage(userId, state.cart);
      } else {
        saveAnonymousCartToStorage(state.cart);
      }
    },
    // Remove item from cart and update storage
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
      
      // Save to appropriate storage
      if (state.user) {
        const userId = state.user.id || state.user._id;
        saveUserCartToStorage(userId, state.cart);
      } else {
        saveAnonymousCartToStorage(state.cart);
      }
    },
    // Update cart item quantity and save to storage
    updateCartItemQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.cart.find(item => item.id === id);
      if (item) {
        item.quantity = quantity;
        if (item.quantity <= 0) {
          state.cart = state.cart.filter(item => item.id !== id);
        }
      }
      
      // Save to appropriate storage
      if (state.user) {
        const userId = state.user.id || state.user._id;
        saveUserCartToStorage(userId, state.cart);
      } else {
        saveAnonymousCartToStorage(state.cart);
      }
    },
    // Update cart item delivery option and location
    updateCartItemDelivery: (state, action) => {
      const { id, deliveryMethod, deliveryLocation } = action.payload;
      const item = state.cart.find(item => item.id === id);
      if (item) {
        if (deliveryMethod !== undefined) {
          item.deliveryMethod = deliveryMethod;
        }
        if (deliveryLocation !== undefined) {
          item.deliveryLocation = deliveryLocation;
        }
      }
      
      // Save to appropriate storage
      if (state.user) {
        const userId = state.user.id || state.user._id;
        saveUserCartToStorage(userId, state.cart);
      } else {
        saveAnonymousCartToStorage(state.cart);
      }
    },
    // Clear cart and remove from storage
    clearCart: (state) => {
      state.cart = [];
      
      // Remove from appropriate storage
      if (state.user) {
        const userId = state.user.id || state.user._id;
        clearUserCartFromStorage(userId);
      } else {
        clearAnonymousCartFromStorage();
      }
    },
    // Merge anonymous cart with user cart on login
    mergeCarts: (state, action) => {
      const anonymousCart = loadAnonymousCartFromStorage();
      const userCart = state.cart;
      
      // Merge carts - for items that exist in both, use the larger quantity
      const mergedCart = [...userCart];
      
      anonymousCart.forEach(anonymousItem => {
        const existingItemIndex = mergedCart.findIndex(item => item.id === anonymousItem.id);
        
        if (existingItemIndex >= 0) {
          // Item exists in both carts, use the larger quantity
          mergedCart[existingItemIndex].quantity = Math.max(
            mergedCart[existingItemIndex].quantity,
            anonymousItem.quantity
          );
        } else {
          // Item doesn't exist in user cart, add it
          mergedCart.push(anonymousItem);
        }
      });
      
      state.cart = mergedCart;
      
      // Save to user storage and clear anonymous cart
      if (state.user) {
        const userId = state.user.id || state.user._id;
        saveUserCartToStorage(userId, mergedCart);
        clearAnonymousCartFromStorage();
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(loginUser.pending, (state) => { state.loading = true; })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.role = action.payload.user.role;
        state.success = true;
        state.isAuthenticated = true;
        
        // Merge anonymous cart with user cart on successful login
        userSlice.caseReducers.mergeCarts(state);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // REGISTER - FIXED: Don't set auth state
      .addCase(registerUser.pending, (state) => { state.loading = true; })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true; // Only set success, not auth state
        // DON'T set user, token, role, or isAuthenticated here
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // LOGOUT
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.role = null;
        state.isAuthenticated = false;
        // Note: cart is preserved for when user logs back in
      })
      // FETCH USER
      .addCase(fetchUser.pending, (state) => { state.loading = true; })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.role = action.payload.role;
        state.isAuthenticated = true;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.user = null;
        state.token = null;
        state.role = null;
        state.isAuthenticated = false;
        // Keep the anonymous cart if user fetch fails
      })
      // UPDATE USER
      .addCase(updateUser.pending, (state) => { state.loading = true; })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.role = action.payload.user.role;
        state.success = true;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // DELETE USER
      .addCase(deleteUser.pending, (state) => { state.loading = true; })
      .addCase(deleteUser.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.role = null;
        state.isAuthenticated = false;
        state.cart = [];
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  clearError, 
  clearSuccess, 
  resetUserState, 
  logoutWithoutClearingCart,
  setCart,
  addToCart, 
  removeFromCart, 
  updateCartItemQuantity,
  updateCartItemDelivery,
  clearCart,
  mergeCarts
} = userSlice.actions;
export default userSlice.reducer;