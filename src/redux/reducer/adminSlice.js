// adminSlice.js (corrected)
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://difasho-backend-1.onrender.com/api/admin";

// Helper function to set auth headers
const authHeader = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Admin Login
export const loginAdmin = createAsyncThunk(
  "admin/loginAdmin",
  async (adminData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${API_URL}/login`, adminData);
      
      // Store token and admin data in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", "admin");
      localStorage.setItem("admin", JSON.stringify(data.admin));
      
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 
        err.response?.data?.error || 
        "Admin login failed"
      );
    }
  }
);

// Admin Register - FIXED: Don't store auth data
export const registerAdmin = createAsyncThunk(
  "admin/registerAdmin",
  async (adminData, { rejectWithValue }) => {
    try {
      const payload = {
        name: adminData.name,
        email: adminData.email,
        password: adminData.password,
        secretKey: adminData.secretKey,
        avatar: adminData.avatar || null
      };
      
      const { data } = await axios.post(`${API_URL}/register`, payload);
      
      // CRITICAL: Don't store any authentication data here
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 
        err.response?.data?.error || 
        "Registration failed"
      );
    }
  }
);

// Fetch Admin Profile
export const fetchAdminProfile = createAsyncThunk(
  "admin/fetchAdminProfile",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${API_URL}/profile`, authHeader());
      return data.admin || data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 
        err.response?.data?.error || 
        "Failed to fetch admin profile"
      );
    }
  }
);

// Update Admin Profile
export const updateAdmin = createAsyncThunk(
  "admin/updateAdmin",
  async (adminData, { rejectWithValue }) => {
    try {
      const { data } = await axios.put(
        `${API_URL}/update`, 
        adminData, 
        authHeader()
      );
      
      // Update localStorage with new admin data
      const storedAdmin = JSON.parse(localStorage.getItem("admin") || "{}");
      const updatedAdmin = { ...storedAdmin, ...(data.admin || data) };
      localStorage.setItem("admin", JSON.stringify(updatedAdmin));
      
      return data.admin || data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 
        err.response?.data?.error || 
        "Failed to update admin profile"
      );
    }
  }
);

// Delete Admin Account
export const deleteAdmin = createAsyncThunk(
  "admin/deleteAdmin",
  async ({ secretKey }, { rejectWithValue }) => {
    try {
      const { data } = await axios.delete(`${API_URL}/delete`, {
        ...authHeader(),
        data: { secretKey }
      });
      
      // Clear localStorage on successful deletion
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("admin");
      
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 
        err.response?.data?.error || 
        "Failed to delete admin account"
      );
    }
  }
);

// Update Last Activity
export const updateLastActivity = createAsyncThunk(
  "admin/updateLastActivity",
  async (timestamp, { rejectWithValue }) => {
    try {
      const { data } = await axios.put(
        `${API_URL}/last-activity`, 
        { lastActivity: timestamp }, 
        authHeader()
      );
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 
        err.response?.data?.error || 
        "Failed to update last activity"
      );
    }
  }
);

// Logout Admin
export const logout = createAsyncThunk(
  "admin/logout",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${API_URL}/logout`, {}, authHeader());
      
      // Clear localStorage on logout
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("admin");
      
      return data;
    } catch (err) {
      // Still clear localStorage even if API call fails
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("admin");
      
      return rejectWithValue(
        err.response?.data?.message || 
        err.response?.data?.error || 
        "Logout failed"
      );
    }
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    loading: false,
    error: null,
    success: false,
    profile: JSON.parse(localStorage.getItem("admin")) || null,
    token: localStorage.getItem("token") || null,
    isAuthenticated: !!localStorage.getItem("token") && localStorage.getItem("role") === "admin",
  },
  reducers: {
    logoutAdmin: (state) => {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("admin");
      state.loading = false;
      state.error = null;
      state.success = false;
      state.profile = null;
      state.token = null;
      state.isAuthenticated = false;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.profile = action.payload.admin;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })
      // Register cases - FIXED: Only set success flag
      .addCase(registerAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerAdmin.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        // DON'T set authentication state here
      })
      .addCase(registerAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Profile cases
      .addCase(fetchAdminProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
        localStorage.setItem("admin", JSON.stringify(action.payload));
      })
      .addCase(fetchAdminProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update Admin cases
      .addCase(updateAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.profile = { ...state.profile, ...(action.payload.admin || action.payload) };
        localStorage.setItem("admin", JSON.stringify(state.profile));
      })
      .addCase(updateAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete Admin cases
      .addCase(deleteAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAdmin.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.profile = null;
        state.token = null;
        state.isAuthenticated = false;
      })
      .addCase(deleteAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update Last Activity cases
      .addCase(updateLastActivity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateLastActivity.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateLastActivity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Logout cases
      .addCase(logout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logout.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.profile = null;
        state.token = null;
        state.isAuthenticated = false;
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.profile = null;
        state.token = null;
        state.isAuthenticated = false;
      });
  },
});

export const { logoutAdmin, clearError, clearSuccess } = adminSlice.actions;
export default adminSlice.reducer;