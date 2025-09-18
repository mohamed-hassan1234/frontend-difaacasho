import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import AboutUs from "./pages/AboutUs";
import Dashboard from "./pages/Dashboard";
import ProductsDashboard from "./Read/Green";
import Vegtables from "./Read/Vegtables";
import All from "./Read/All";
import Ourservice from "./components/Ourservice";
import About from "./pages/AboutUs";
import Blog from "./pages/Blog";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Cart from "./components/Cart";
import ProductList from "./pages/ProductList";
import Orders from "./pages/Customers";
import Profile from "./pages/Profile";
import Status from "./components/Status";

import PrivateRoutes from "./pages/PriviteRoutes"; // ✅ import
import Setting from "./pages/Setting";

const App = () => {
  return (
    <>
      <div>
        <div className="sticky top-0 z-50"></div>

        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Ourservice" element={<Ourservice />} />
          <Route path="/AboutUs" element={<About />} />
          <Route path="/products" element={<ProductsDashboard />} />
          <Route path="/veg" element={<ProductList />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/setting" element={<Setting />} />
          <Route path="/orders" element={<Status />} />

          {/* User-only private routes */}
          <Route element={<PrivateRoutes role="user" />}>
            <Route path="/order" element={<Orders />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/status" element={<Status />} />
            <Route path="/cart" element={<Cart />} />
          </Route>

          {/* Admin-only private route */}
          <Route element={<PrivateRoutes role="admin" />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
        </Routes>
      </div>
    </>
  );
};

export default App;
