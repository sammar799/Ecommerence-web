import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

export default function GiftBoxes() {
  // Sample gift boxes - in production, this would come from API
  const giftBoxes = [
    { id: 1, name: 'Premium Gift Box Set', image: 'https://placehold.co/200x200', price: 49.99, oldPrice: 79.99, rating: 8.5 },
    { id: 2, name: 'Luxury Gift Collection', image: 'https://placehold.co/200x200', price: 89.99, oldPrice: 129.99, rating: 9.0 },
    { id: 3, name: 'Corporate Gift Package', image: 'https://placehold.co/200x200', price: 39.99, oldPrice: 59.99, rating: 7.8 },
    { id: 4, name: 'Holiday Gift Box', image: 'https://placehold.co/200x200', price: 59.99, oldPrice: 89.99, rating: 8.2 }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Gift Boxes</h1>
        <p className="text-gray-600">Perfect gift sets for any occasion</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {giftBoxes.map(product => (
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

