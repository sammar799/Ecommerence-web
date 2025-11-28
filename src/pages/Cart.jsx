import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, saveForLater, moveToCart, getCartTotal } = useCart();
  const cartItems = cart.items || [];
  const savedItems = cart.savedForLater || [];
  const [couponCode, setCouponCode] = useState('');

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    await updateQuantity(itemId, newQuantity);
  };

  const handleRemoveItem = async (itemId) => {
    await removeFromCart(itemId);
  };

  const handleSaveForLater = async (itemId) => {
    await saveForLater(itemId);
  };

  const handleMoveToCart = async (itemId) => {
    await moveToCart(itemId);
  };

  const subtotal = getCartTotal();
  const discount = 60.00;
  const tax = 14.00;
  const total = subtotal - discount + tax;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My cart ({cartItems.length})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {/* Cart Items */}
          <div className="space-y-4">
            {cartItems.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-600 mb-4">Your cart is empty</p>
                <Link
                  to="/listing"
                  className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              cartItems.map((item) => {
                const product = item.product || item;
                const itemId = item._id || item.id;
                return (
                  <div key={itemId} className="bg-white rounded-lg shadow-md p-4 md:p-6">
                    <div className="flex flex-col md:flex-row gap-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full md:w-32 h-32 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-2">{product.name || 'T-shirts with multiple colors, for men and lady'}</h3>
                        <div className="text-sm text-gray-600 space-y-1 mb-4">
                          <p>T-shirts with multiple colors, for men and lady</p>
                          <p>Size: {item.size || 'medium'}, Color: {item.color || 'blue'}, Material: {item.material || 'Plastic'}</p>
                          <p>Seller: {item.seller || 'Artel Market'}</p>
                        </div>
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                          <div className="flex items-center gap-4">
                            <label className="text-sm text-gray-700">
                              Qty:
                              <select
                                value={item.quantity || 1}
                                onChange={(e) => handleUpdateQuantity(itemId, Number(e.target.value))}
                                className="ml-2 px-2 py-1 border border-gray-300 rounded"
                              >
                                {[...Array(20)].map((_, i) => (
                                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                                ))}
                              </select>
                            </label>
                            <p className="text-lg font-bold text-gray-900">
                              ${((product.price || 0) * (item.quantity || 1)).toFixed(2)}
                            </p>
                          </div>
                          <div className="flex gap-4">
                            <button
                              onClick={() => handleSaveForLater(itemId)}
                              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                            >
                              Save for later
                            </button>
                            <button
                              onClick={() => handleRemoveItem(itemId)}
                              className="text-red-600 hover:text-red-700 text-sm font-medium"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Back to Shop */}
          {cartItems.length > 0 && (
            <div className="flex justify-between items-center">
              <Link
                to="/listing"
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to shop
              </Link>
              <button
                onClick={() => {
                  cartItems.forEach(item => {
                    const itemId = item._id || item.id;
                    handleRemoveItem(itemId);
                  });
                }}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Remove all
              </button>
            </div>
          )}

          {/* Service Guarantees */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Secure payment</h3>
              <p className="text-sm text-gray-600">Have you ever finally just.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Customer support</h3>
              <p className="text-sm text-gray-600">Have you ever finally just.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Free delivery</h3>
              <p className="text-sm text-gray-600">Have you ever finally just.</p>
            </div>
          </div>

          {/* Saved for Later */}
          {savedItems.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Saved for later</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {savedItems.map((item) => {
                  const product = item.product || item;
                  const itemId = item._id || item.id;
                  return (
                    <div key={itemId} className="bg-white rounded-lg shadow-md p-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-32 object-cover rounded mb-3"
                      />
                      <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                      <p className="text-lg font-bold text-gray-900 mb-3">${(product.price || 0).toFixed(2)}</p>
                      <button
                        onClick={() => handleMoveToCart(itemId)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Move to cart
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            {/* Coupon Section */}
            <div className="mb-6 pb-6 border-b">
              <h3 className="font-semibold text-gray-900 mb-3">Have a coupon?</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add coupon"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="px-4 py-2 text-blue-600 font-medium hover:text-blue-700">
                  Apply
                </button>
              </div>
            </div>

            {/* Order Details */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Order details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="text-gray-900 font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Discount:</span>
                  <span className="text-red-600 font-medium">- ${discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax:</span>
                  <span className="text-green-600 font-medium">+ ${tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3 flex justify-between">
                  <span className="text-lg font-bold text-gray-900">Total:</span>
                  <span className="text-lg font-bold text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Checkout Button */}
            <button className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold mb-4">
              Checkout
            </button>

            {/* Payment Methods */}
            <div className="flex items-center justify-center gap-4">
              <div className="w-10 h-8 bg-gray-200 rounded flex items-center justify-center text-xs font-semibold">AE</div>
              <div className="w-10 h-8 bg-red-600 rounded flex items-center justify-center text-white text-xs font-semibold">MC</div>
              <div className="w-10 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-semibold">V</div>
              <div className="w-10 h-8 bg-black rounded flex items-center justify-center text-white text-xs font-semibold">AP</div>
            </div>
          </div>
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-500 py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 opacity-50" style={{ transform: 'skewY(-2deg)' }}></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-white">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Super discount on more than 100 USD</h2>
              <p className="text-blue-100">Have you ever finally just write dummy info</p>
            </div>
            <Link
              to="/listing"
              className="px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-semibold whitespace-nowrap"
            >
              Shop now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
