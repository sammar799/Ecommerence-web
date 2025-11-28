import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({product}){
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      setAdding(true);
      await addToCart(product, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      alert('Failed to add item to cart. Please try again.');
    } finally {
      setAdding(false);
    }
  };

return(
   <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 relative">
    <div className="relative">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded"/>
      <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>
    </div>
    <div className="mt-3">
      <div className="flex items-center gap-1 mb-2">
        <div className="flex text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
            </svg>
          ))}
        </div>
        <span className="text-sm text-gray-600 ml-1">{product.rating || '7.5'}</span>
      </div>
      <Link to={`/product/${product.id || product._id}`}>
        <h3 className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors line-clamp-2">{product.name}</h3>
      </Link>
      <div className="mt-2 flex items-center gap-2">
        <p className="text-lg font-bold text-gray-900">${product.price}</p>
        {product.oldPrice && (
          <p className="text-sm text-gray-500 line-through">${product.oldPrice}</p>
        )}
      </div>
      <button 
        onClick={handleAddToCart}
        disabled={adding || added}
        className={`mt-3 w-full py-2 rounded transition-colors font-medium ${
          added 
            ? 'bg-green-600 text-white' 
            : adding 
            ? 'bg-blue-400 text-white cursor-wait' 
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {adding ? 'Adding...' : added ? 'Added!' : 'Add to cart'}
      </button>
    </div>
   </div>
)
}
