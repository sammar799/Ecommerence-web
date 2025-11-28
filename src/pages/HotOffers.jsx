import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

export default function HotOffers() {
  // Sample hot offers - in production, this would come from API
  const hotOffers = [
    { id: 1, name: 'Smartwatch', image: 'https://placehold.co/200x200', price: 99.50, oldPrice: 1128.00, rating: 7.5 },
    { id: 2, name: 'Laptop', image: 'https://placehold.co/200x200', price: 99.50, oldPrice: 1128.00, rating: 7.5 },
    { id: 3, name: 'GoPro Camera', image: 'https://placehold.co/200x200', price: 99.50, oldPrice: 1128.00, rating: 7.5 },
    { id: 4, name: 'Headphones', image: 'https://placehold.co/200x200', price: 99.50, oldPrice: 1128.00, rating: 7.5 },
    { id: 5, name: 'DSLR Camera', image: 'https://placehold.co/200x200', price: 99.50, oldPrice: 1128.00, rating: 7.5 },
    { id: 6, name: 'Smartphone', image: 'https://placehold.co/200x200', price: 99.50, oldPrice: 1128.00, rating: 7.5 }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Hot Offers</h1>
        <p className="text-gray-600">Check out our hottest deals and limited-time offers!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {hotOffers.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/listing"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          View All Products
        </Link>
      </div>
    </div>
  );
}

