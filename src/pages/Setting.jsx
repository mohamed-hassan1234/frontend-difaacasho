import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { 
  fetchAdminProfile, 
  updateAdmin, 
  deleteAdmin, 
  logout, 
  updateLastActivity,
  clearError 
} from "../redux/reducer/adminSlice";
import Swal from "sweetalert2";
import toast, { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Mail, 
  Lock, 
  Trash2, 
  LogOut, 
  Settings, 
  Shield,
  Eye,
  EyeOff,
  Key,
  Save,
  RefreshCw,
  Calendar,
  Clock,
  Zap,
  Activity,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  XCircle,
  Server,
  Cpu,
  Database,
  ShieldCheck,
  Globe,
  Code
} from "lucide-react";

const Setting = () => {
  const dispatch = useDispatch();
  const { profile, loading, error } = useSelector((state) => state.admin);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showSecretKey, setShowSecretKey] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastActivity, setLastActivity] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [expandedSections, setExpandedSections] = useState({
    profile: true,
    security: false,
    activity: false
  });

  useEffect(() => {
    dispatch(fetchAdminProfile());
    
    // Set up activity tracking
    const activityEvents = ['mousedown', 'keypress', 'scroll', 'touchstart'];
    
    const updateActivity = () => {
      const now = new Date().toISOString();
      setLastActivity(now);
      dispatch(updateLastActivity(now));
    };
    
    // Add event listeners for user activity
    activityEvents.forEach(event => {
      window.addEventListener(event, updateActivity);
    });
    
    // Initial activity
    updateActivity();
    
    // Cleanup event listeners
    return () => {
      activityEvents.forEach(event => {
        window.removeEventListener(event, updateActivity);
      });
    };
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setEmail(profile.email || "");
    }
  }, [profile]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      // Clear error after showing it
      setTimeout(() => dispatch(clearError()), 3000);
    }
  }, [error, dispatch]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    if (!email && !password) {
      toast.error('Please enter email or password to update');
      return;
    }
    
    setIsUpdating(true);
    
    try {
      // Create update data object with only provided fields
      const updateData = {};
      if (email && email !== profile.email) updateData.email = email;
      if (password) updateData.password = password;
      
      await dispatch(updateAdmin(updateData)).unwrap();
      toast.success('Profile updated successfully!');
      setPassword("");
    } catch (error) {
      toast.error(error || 'Failed to update profile');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!secretKey) {
      toast.error('Please enter your secret key to delete account');
      return;
    }

    const result = await Swal.fire({
      title: 'Are you absolutely sure?',
      html: `
        <div class="text-left">
          <p class="text-red-600 mb-2">This action cannot be undone. This will permanently:</p>
          <ul class="list-disc list-inside text-gray-700">
            <li>Delete your admin account</li>
            <li>Remove all your data</li>
            <li>Revoke your access permanently</li>
          </ul>
        </div>
      `,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#4f46e5',
      confirmButtonText: 'Yes, delete my account',
      cancelButtonText: 'Cancel',
      background: '#fff',
      color: '#000',
      iconColor: '#dc2626',
      customClass: {
        popup: 'border border-gray-300 rounded-2xl',
        confirmButton: 'bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-medium text-white',
        cancelButton: 'bg-gray-300 hover:bg-gray-400 px-6 py-3 rounded-lg font-medium text-gray-800 mr-3'
      }
    });

    if (result.isConfirmed) {
      try {
        await dispatch(deleteAdmin({ secretKey })).unwrap();
        toast.success('Account deleted successfully');
      } catch (error) {
        toast.error(error || 'Failed to delete account');
      }
    }
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Logout?',
      text: 'Are you sure you want to logout?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#4f46e5',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, logout',
      cancelButtonText: 'Cancel',
      background: '#fff',
      color: '#000',
      customClass: {
        popup: 'border border-gray-300 rounded-2xl',
        confirmButton: 'bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white',
        cancelButton: 'bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-lg text-gray-800 mr-3'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(logout());
        window.location.href = "/login";
      }
    });
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Format date and time functions
  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatExactTime = (dateString) => {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatFullDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  // Calculate time since creation
  const getTimeSinceCreation = (dateString) => {
    if (!dateString) return 'N/A';
    
    const created = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - created);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    
    return `${diffDays} days`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-4 md:p-6 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>
      
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'rgba(30, 30, 40, 0.95)',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '14px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(10px)'
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header with animated gradient */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-10 md:mb-14 mt-4"
        >
          <motion.div 
            className="inline-flex items-center justify-center w-20 h-20 mb-5 rounded-3xl"
            style={{
              background: 'linear-gradient(145deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2), rgba(236,72,153,0.2))',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
            whileHover={{ 
              scale: 1.05,
              rotate: [0, -5, 0, 5, 0],
            }}
            transition={{ duration: 0.5 }}
          >
            <Settings size={36} className="text-purple-300" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 pb-2">
            Administrator Console
          </h1>
          <p className="text-purple-200 mt-3 text-lg">Manage your account with precision and control</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          {/* Sidebar Navigation */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/4"
          >
            <div className="bg-gray-900/50 backdrop-blur-md rounded-2xl p-5 border border-gray-800/50 shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-purple-200">Navigation</h2>
                <div className="w-8 h-8 bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Code size={16} className="text-purple-400" />
                </div>
              </div>
              
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full text-left py-3 px-4 rounded-xl flex items-center transition-all duration-300 ${activeTab === "profile" ? 'bg-purple-900/30 text-white border border-purple-700/50' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}
                >
                  <User size={18} className="mr-3" />
                  Profile Settings
                </button>
                
                <button
                  onClick={() => setActiveTab("security")}
                  className={`w-full text-left py-3 px-4 rounded-xl flex items-center transition-all duration-300 ${activeTab === "security" ? 'bg-purple-900/30 text-white border border-purple-700/50' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}
                >
                  <ShieldCheck size={18} className="mr-3" />
                  Security
                </button>
                
                <button
                  onClick={() => setActiveTab("activity")}
                  className={`w-full text-left py-3 px-4 rounded-xl flex items-center transition-all duration-300 ${activeTab === "activity" ? 'bg-purple-900/30 text-white border border-purple-700/50' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}
                >
                  <Activity size={18} className="mr-3" />
                  Activity Log
                </button>
              </nav>
              
              <div className="mt-8 pt-6 border-t border-gray-800/50">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  className="w-full bg-gradient-to-r from-purple-700/30 to-pink-700/30 hover:from-purple-700/40 hover:to-pink-700/40 text-white py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center border border-gray-700/50"
                >
                  <LogOut size={18} className="mr-2" />
                  Logout Session
                </motion.button>
              </div>
            </div>
            
            {/* Status Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gray-900/50 backdrop-blur-md rounded-2xl p-5 mt-6 border border-gray-800/50 shadow-2xl"
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center text-purple-200">
                <Server size={18} className="mr-2 text-blue-400" />
                System Status
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Account Status</span>
                  <span className="flex items-center bg-green-900/30 text-green-400 px-2 py-1 rounded-full text-xs">
                    <CheckCircle size={12} className="mr-1" /> Active
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Role Level</span>
                  <span className="text-blue-400 text-sm">Super Administrator</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Member For</span>
                  <span className="text-gray-300 text-sm">
                    {profile ? getTimeSinceCreation(profile.createdAt) : 'N/A'}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Last Profile Update</span>
                  <span className="text-gray-300 text-sm">
                    {profile ? formatDateTime(profile.updatedAt) : 'N/A'}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400 flex items-center">
                    <Activity size={12} className="mr-1" />
                    Current Activity
                  </span>
                  <span className="text-gray-300 text-sm">
                    {lastActivity ? formatExactTime(lastActivity) : 'N/A'}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Main Content Area */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:w-3/4"
          >
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="bg-gray-900/50 backdrop-blur-md rounded-2xl p-6 border border-gray-800/50 shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-semibold text-white flex items-center">
                    <User size={24} className="mr-3 text-purple-400" />
                    Profile Information
                  </h2>
                  <div className="bg-purple-900/30 px-3 py-1 rounded-full text-sm text-purple-300 flex items-center">
                    <Database size={14} className="mr-1" />
                    Personal Data
                  </div>
                </div>

                {loading && !profile && (
                  <div className="flex justify-center py-10">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <RefreshCw size={28} className="text-purple-400" />
                    </motion.div>
                    <span className="ml-3 text-purple-200">Loading profile data...</span>
                  </div>
                )}

                {profile && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                    <motion.div 
                      className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50 backdrop-blur-sm"
                      whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    >
                      <div className="flex items-center mb-3">
                        <div className="w-10 h-10 bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                          <User size={18} className="text-blue-400" />
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Username</p>
                          <p className="font-medium text-white text-lg">{profile.username || profile.name || 'N/A'}</p>
                        </div>
                      </div>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50 backdrop-blur-sm"
                      whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    >
                      <div className="flex items-center mb-3">
                        <div className="w-10 h-10 bg-green-900/30 rounded-lg flex items-center justify-center mr-3">
                          <Mail size={18} className="text-green-400" />
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Email Address</p>
                          <p className="font-medium text-white text-lg">{profile.email}</p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50 backdrop-blur-sm"
                      whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    >
                      <div className="flex items-center mb-3">
                        <div className="w-10 h-10 bg-purple-900/30 rounded-lg flex items-center justify-center mr-3">
                          <Calendar size={18} className="text-purple-400" />
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Account Created</p>
                          <p className="font-medium text-white text-lg">{formatDateTime(profile.createdAt)}</p>
                          <p className="text-gray-400 text-xs flex items-center mt-1">
                            <Clock size={12} className="mr-1" />
                            {formatExactTime(profile.createdAt)}
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50 backdrop-blur-sm"
                      whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    >
                      <div className="flex items-center mb-3">
                        <div className="w-10 h-10 bg-yellow-900/30 rounded-lg flex items-center justify-center mr-3">
                          <Zap size={18} className="text-yellow-400" />
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Last Updated</p>
                          <p className="font-medium text-white text-lg">{formatDateTime(profile.updatedAt)}</p>
                          <p className="text-gray-400 text-xs flex items-center mt-1">
                            <Clock size={12} className="mr-1" />
                            {formatExactTime(profile.updatedAt)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                )}

                <motion.div 
                  className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50 mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <div 
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => toggleSection('profile')}
                  >
                    <h3 className="text-lg font-medium text-white flex items-center">
                      <Settings size={18} className="mr-2 text-purple-400" />
                      Update Profile
                    </h3>
                    {expandedSections.profile ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                  
                  <AnimatePresence>
                    {expandedSections.profile && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <form onSubmit={handleUpdate} className="mt-5 space-y-5">
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                              <Mail size={16} className="mr-2 text-blue-400" />
                              Email Address
                            </label>
                            <input
                              type="email"
                              placeholder="Enter new email address"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full bg-gray-900/50 border border-gray-700/50 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                              <Lock size={16} className="mr-2 text-green-400" />
                              New Password
                            </label>
                            <div className="relative">
                              <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter new password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-gray-900/50 border border-gray-700/50 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 pr-12 backdrop-blur-sm"
                              />
                              <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3 text-gray-400 hover:text-gray-200 transition-colors"
                              >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                              </button>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">Leave blank to keep current password</p>
                          </div>

                          <motion.button
                            type="submit"
                            disabled={isUpdating || (!email && !password)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                          >
                            {isUpdating ? (
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              >
                                <RefreshCw size={20} className="mr-2" />
                              </motion.div>
                            ) : (
                              <Save size={20} className="mr-2" />
                            )}
                            {isUpdating ? "Updating Profile..." : "Save Changes"}
                          </motion.button>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="bg-gray-900/50 backdrop-blur-md rounded-2xl p-6 border border-gray-800/50 shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-semibold text-white flex items-center">
                    <ShieldCheck size={24} className="mr-3 text-blue-400" />
                    Security Settings
                  </h2>
                  <div className="bg-blue-900/30 px-3 py-1 rounded-full text-sm text-blue-300 flex items-center">
                    <Globe size={14} className="mr-1" />
                    Protected Access
                  </div>
                </div>

                <motion.div 
                  className="bg-red-900/20 p-5 rounded-xl border border-red-700/50 mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div 
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => toggleSection('security')}
                  >
                    <h3 className="text-lg font-medium text-white flex items-center">
                      <Shield size={18} className="mr-2 text-red-400" />
                      Danger Zone
                    </h3>
                    {expandedSections.security ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                  
                  <AnimatePresence>
                    {expandedSections.security && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5">
                          <p className="text-red-200 text-sm mb-5">
                            Once you delete your account, there is no going back. Please be certain.
                          </p>

                          <div className="mb-5">
                            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                              <Key size={16} className="mr-2 text-yellow-400" />
                              Secret Key Verification
                            </label>
                            <div className="relative">
                              <input
                                type={showSecretKey ? "text" : "password"}
                                placeholder="Enter your secret key to confirm"
                                value={secretKey}
                                onChange={(e) => setSecretKey(e.target.value)}
                                className="w-full bg-gray-900/50 border border-red-700/50 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 pr-12 backdrop-blur-sm"
                              />
                              <button
                                type="button"
                                onClick={() => setShowSecretKey(!showSecretKey)}
                                className="absolute right-3 top-3 text-gray-400 hover:text-gray-200 transition-colors"
                              >
                                {showSecretKey ? <EyeOff size={20} /> : <Eye size={20} />}
                              </button>
                            </div>
                          </div>

                          <motion.button
                            onClick={handleDelete}
                            disabled={!secretKey}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-gradient-to-r from-red-700 to-red-800 text-white py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                          >
                            <Trash2 size={20} className="mr-2" />
                            Permanently Delete Account
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <motion.div 
                    className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50 backdrop-blur-sm"
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  >
                    <div className="flex items-center mb-3">
                      <div className="w-12 h-12 bg-green-900/30 rounded-xl flex items-center justify-center mr-4">
                        <CheckCircle size={20} className="text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white">Two-Factor Authentication</h3>
                        <p className="text-gray-400 text-sm">Add an extra layer of security</p>
                      </div>
                    </div>
                    <button className="w-full mt-4 bg-gray-700/50 hover:bg-gray-700/70 text-white py-2 rounded-lg text-sm transition-colors">
                      Enable 2FA
                    </button>
                  </motion.div>

                  <motion.div 
                    className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50 backdrop-blur-sm"
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  >
                    <div className="flex items-center mb-3">
                      <div className="w-12 h-12 bg-blue-900/30 rounded-xl flex items-center justify-center mr-4">
                        <Cpu size={20} className="text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white">Active Sessions</h3>
                        <p className="text-gray-400 text-sm">Manage your login sessions</p>
                      </div>
                    </div>
                    <button className="w-full mt-4 bg-gray-700/50 hover:bg-gray-700/70 text-white py-2 rounded-lg text-sm transition-colors">
                      View Sessions
                    </button>
                  </motion.div>
                </div>
              </div>
            )}

            {/* Activity Tab */}
            {activeTab === "activity" && (
              <div className="bg-gray-900/50 backdrop-blur-md rounded-2xl p-6 border border-gray-800/50 shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-semibold text-white flex items-center">
                    <Activity size={24} className="mr-3 text-green-400" />
                    Activity Monitoring
                  </h2>
                  <div className="bg-green-900/30 px-3 py-1 rounded-full text-sm text-green-300 flex items-center">
                    <Clock size={14} className="mr-1" />
                    Real-time Tracking
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                  <motion.div 
                    className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50 backdrop-blur-sm"
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  >
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-purple-900/30 rounded-xl flex items-center justify-center mr-4">
                        <Calendar size={20} className="text-purple-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white">Account Created</h3>
                        <p className="text-gray-400 text-sm">{profile ? formatFullDateTime(profile.createdAt) : 'N/A'}</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50 backdrop-blur-sm"
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  >
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-yellow-900/30 rounded-xl flex items-center justify-center mr-4">
                        <Zap size={20} className="text-yellow-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white">Last Updated</h3>
                        <p className="text-gray-400 text-sm">{profile ? formatFullDateTime(profile.updatedAt) : 'N/A'}</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50 backdrop-blur-sm"
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  >
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-blue-900/30 rounded-xl flex items-center justify-center mr-4">
                        <Clock size={20} className="text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white">Last Activity</h3>
                        <p className="text-gray-400 text-sm">{lastActivity ? formatFullDateTime(lastActivity) : 'N/A'}</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50 backdrop-blur-sm"
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  >
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-green-900/30 rounded-xl flex items-center justify-center mr-4">
                        <Globe size={20} className="text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white">Account Age</h3>
                        <p className="text-gray-400 text-sm">{profile ? getTimeSinceCreation(profile.createdAt) : 'N/A'}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <motion.div 
                  className="bg-gray-800/30 p-5 rounded-xl border border-gray-700/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <div 
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => toggleSection('activity')}
                  >
                    <h3 className="text-lg font-medium text-white flex items-center">
                      <Activity size={18} className="mr-2 text-green-400" />
                      Recent Activities
                    </h3>
                    {expandedSections.activity ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                  
                  <AnimatePresence>
                    {expandedSections.activity && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 space-y-4">
                          {[1, 2, 3].map((item) => (
                            <motion.div 
                              key={item}
                              className="flex items-center p-3 bg-gray-900/50 rounded-lg border border-gray-700/30"
                              whileHover={{ x: 5 }}
                              transition={{ duration: 0.2 }}
                            >
                              <div className="w-8 h-8 bg-purple-900/30 rounded-full flex items-center justify-center mr-3">
                                <Settings size={14} className="text-purple-400" />
                              </div>
                              <div>
                                <p className="text-white text-sm">Profile updated</p>
                                <p className="text-gray-400 text-xs">2 hours ago</p>
                              </div>
                            </motion.div>
                          ))}
                          
                          <div className="text-center pt-2">
                            <button className="text-purple-400 hover:text-purple-300 text-sm flex items-center justify-center w-full">
                              View full activity log
                              <ChevronDown size={16} className="ml-1" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Setting;