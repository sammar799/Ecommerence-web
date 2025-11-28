import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Header(){
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user, logout } = useAuth();
    const { getCartItemCount } = useCart();
    const cartCount = getCartItemCount();

    return(
        <header className="bg-white shadow-md sticky top-0 z-50">
            {/* Top Bar */}
            <div className="border-b border-gray-200">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-blue-600">
                            <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                            </div>
          Brand
        </Link>

                        {/* Search Bar */}
                        <div className="flex-1 max-w-2xl w-full">
                            <div className="flex gap-2">
                                <select className="px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 text-sm">
                                    <option>All category</option>
                                    <option>Electronics</option>
                                    <option>Clothing</option>
                                    <option>Home & Garden</option>
                                </select>
                                <input
                                    type="text"
                                    placeholder="Search"
                                    className="flex-1 px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <button className="px-6 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition-colors font-medium">
                                    Search
                                </button>
                            </div>
                        </div>

                        {/* User Actions */}
        <div className="flex items-center gap-4">
                            <div className="hidden md:flex items-center gap-4 text-sm text-gray-700">
                                {user ? (
                                    <>
                                        <Link to="/profile" className="hover:text-blue-600 transition-colors">Profile</Link>
                                        <Link to="/messages" className="hover:text-blue-600 transition-colors">Message</Link>
                                        <Link to="/orders" className="hover:text-blue-600 transition-colors">Orders</Link>
                                        {user.role === 'admin' && (
                                            <Link to="/admin" className="hover:text-blue-600 transition-colors">Admin</Link>
                                        )}
                                        <button onClick={logout} className="hover:text-blue-600 transition-colors">Logout</button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" className="hover:text-blue-600 transition-colors">Login</Link>
                                        <Link to="/register" className="hover:text-blue-600 transition-colors">Register</Link>
                                    </>
                                )}
                                <Link to="/cart" className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    My cart
                                    {cartCount > 0 && (
                                        <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">{cartCount}</span>
                                    )}
          </Link>
        </div>
                            <div className="hidden md:flex items-center gap-2 text-sm">
                                <select className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none">
                                    <option>English, USD</option>
                                </select>
                                <select className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none flex items-center gap-1">
                                    <option>Ship to</option>
                                </select>
                            </div>
                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="md:hidden text-gray-700"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    {mobileMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
        </div>
            </div>

            {/* Navigation Bar */}
            <div className="border-b border-gray-200">
                <div className="container mx-auto px-4">
                    <nav className="hidden md:flex items-center gap-6 py-3">
                        <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">All category</Link>
                        <Link to="/hot-offers" className="text-gray-700 hover:text-blue-600 transition-colors">Hot offers</Link>
                        <Link to="/gift-boxes" className="text-gray-700 hover:text-blue-600 transition-colors">Gift boxes</Link>
                        <Link to="/projects" className="text-gray-700 hover:text-blue-600 transition-colors">Projects</Link>
                        <Link to="/menu-item" className="text-gray-700 hover:text-blue-600 transition-colors">Menu item</Link>
                        <div className="relative group ml-auto">
                            <button className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors">
                                Help
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                        </div>
                    </nav>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="md:hidden py-4 space-y-2">
                            <Link to="/" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Home</Link>
                            <Link to="/listing" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Products</Link>
                            <Link to="/cart" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">My Cart</Link>
                            <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Profile</Link>
                            <Link to="/orders" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Orders</Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}
