import { Link } from 'react-router-dom';

export default function ProductList({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 flex flex-col md:flex-row gap-4">
      <div className="w-full md:w-48 flex-shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 md:h-full object-cover rounded"
        />
      </div>
      <div className="flex-1">
        <Link to={`/product/${product.id || product._id}`}>
          <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors mb-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-4 mb-2">
          <div className="flex items-center gap-1">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-600 ml-1">{product.rating || '7.5'}</span>
          </div>
          <span className="text-sm text-gray-600">{product.orders || '154'} orders</span>
          <span className="text-sm text-green-600 font-medium">Free Shipping</span>
        </div>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.'}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-900">${product.price}</p>
            {product.oldPrice && (
              <p className="text-sm text-gray-500 line-through">${product.oldPrice}</p>
            )}
          </div>
          <div className="flex items-center gap-4">
            <Link
              to={`/product/${product.id || product._id}`}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              View details
            </Link>
            <button className="p-2 text-gray-600 hover:text-red-500 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

