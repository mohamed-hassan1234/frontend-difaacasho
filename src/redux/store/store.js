import { configureStore } from "@reduxjs/toolkit";
import adminReducer from "../reducer/adminSlice";
// import electronicsReducer from "../reducer/electronicsSlice";
import userReducer from "../reducer/userSlice"; // ✅ import the user reducer
import cartReducer from "../reducer/cartSlice"; 
// import orderReducer from "../reducer/orderSlice"; 
export const store = configureStore({
  reducer: {
    admin: adminReducer,
    // electronics: electronicsReducer,
    user: userReducer, // ✅ add it here
    cart: cartReducer,
    // orders: orderReducer, 
    // whta  i  write  here
  },
});
