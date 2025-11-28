import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Listing from './pages/Listing';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import HotOffers from './pages/HotOffers';
import GiftBoxes from './pages/GiftBoxes';
import Projects from './pages/Projects';
import MenuItem from './pages/MenuItem';
import Messages from './pages/Messages';
import AdminLayout from './pages/Admin/AdminLayout';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminProducts from './pages/Admin/Products';
import AddProduct from './pages/Admin/AddProduct';
import EditProduct from './pages/Admin/EditProduct';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

import './App.css';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
    <Router>
      <div className='min-h-screen flex flex-col'>
            <Header />
        <main className='flex-1'>
          <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/listing" element={<Listing />} />
                <Route path="/product/:id" element={<Product />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/hot-offers" element={<HotOffers />} />
                <Route path="/gift-boxes" element={<GiftBoxes />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/menu-item" element={<MenuItem />} />
                <Route path="/messages" element={<Messages />} />
                <Route
                  path="/admin"
                  element={
                    <PrivateRoute>
                      <AdminRoute>
                        <AdminLayout />
                      </AdminRoute>
                    </PrivateRoute>
                  }
                >
                  <Route index element={<AdminDashboard />} />
                  <Route path="products" element={<AdminProducts />} />
                  <Route path="products/add" element={<AddProduct />} />
                  <Route path="products/edit/:id" element={<EditProduct />} />
                </Route>
          </Routes>
        </main>
            <Footer />
      </div>
    </Router>
      </CartProvider>
    </AuthProvider>
  );
}


