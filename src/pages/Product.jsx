import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function Product() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async () => {
    try {
      setAdding(true);
      await addToCart(product, quantity);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      alert('Failed to add item to cart. Please try again.');
    } finally {
      setAdding(false);
    }
  };

  // Sample product data - will be replaced with API call in Week 2
  const product = {
    id: id,
    name: "Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle",
    images: [
      'https://placehold.co/600x600',
      'https://placehold.co/600x600',
      'https://placehold.co/600x600',
      'https://placehold.co/600x600',
      'https://placehold.co/600x600',
      'https://placehold.co/600x600'
    ],
    price: 98.00,
    oldPrice: 1128.00,
    rating: 9.3,
    reviews: 32,
    sold: 154,
    inStock: true,
    tieredPricing: [
      { range: '50-100 pcs', price: 98.00 },
      { range: '100-700 pcs', price: 90.00 },
      { range: '700+ pcs', price: 78.00 }
    ],
    specifications: {
      price: 'Negotiable',
      type: 'Classic shoes',
      material: 'Plastic material',
      design: 'Modern nice',
      customization: 'Customized logo and design custom packages',
      protection: 'Refund Policy',
      warranty: '2 years full warranty',
      model: '#8786867',
      style: 'Classic style',
      certificate: 'ISO-898921212',
      size: '34mm x 450mm x 19mm',
      memory: '36GB RAM'
    },
    seller: {
      name: 'R Guanjoi Trading LLC',
      location: 'Germany, Berlin',
      verified: true,
      worldwideShipping: true
    },
    relatedProducts: [
      { id: 1, name: "Men Blazers Sets Elegant Formal", image: 'https://placehold.co/200x200', price: 7.00, oldPrice: 99.50 },
      { id: 2, name: "Men Shirt Sleeve Polo Contrast", image: 'https://placehold.co/200x200', price: 7.00, oldPrice: 99.50 },
      { id: 3, name: "Apple Watch Series Space Gray", image: 'https://placehold.co/200x200', price: 7.00, oldPrice: 99.50 },
      { id: 4, name: "Basketball Crew Socks Long Stuff", image: 'https://placehold.co/200x200', price: 7.00, oldPrice: 99.50 },
      { id: 5, name: "New Summer Men's castrol T-Shirts", image: 'https://placehold.co/200x200', price: 7.00, oldPrice: 99.50 }
    ]
  };

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'shipping', label: 'Shipping' },
    { id: 'about-seller', label: 'About seller' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <div className="mb-4">
        <nav className="text-sm text-gray-600">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/listing" className="hover:text-blue-600">Clothings</Link>
          <span className="mx-2">/</span>
          <Link to="/listing" className="hover:text-blue-600">Men's wear</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Summer clothing</span>
        </nav>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column - Product Images */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="mb-4">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-contain rounded"
              />
            </div>
            <div className="grid grid-cols-6 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`border-2 rounded overflow-hidden ${
                    selectedImage === index ? 'border-blue-600' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Column - Product Info */}
        <div className="lg:col-span-4">
          {/* Product Information */}
          <div className="bg-white rounded-lg shadow-md p-6">
            {product.inStock && (
              <div className="mb-4">
                <span className="inline-flex items-center gap-2 text-green-600 font-medium">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  In stock
                </span>
              </div>
            )}
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
                <span className="ml-2 font-semibold">{product.rating}</span>
              </div>
              <span className="text-gray-600">{product.reviews} reviews</span>
              <span className="text-gray-600">{product.sold} sold</span>
            </div>
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Price</h3>
              <div className="space-y-2">
                {product.tieredPricing.map((tier, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-gray-700">{tier.range}</span>
                    <span className="font-bold text-gray-900">${tier.price}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t pt-4">
              <h3 className="font-semibold text-gray-900 mb-3">Specifications</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Price:</span>
                  <span className="text-gray-900">{product.specifications.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="text-gray-900">{product.specifications.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Material:</span>
                  <span className="text-gray-900">{product.specifications.material}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Design:</span>
                  <span className="text-gray-900">{product.specifications.design}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Customization:</span>
                  <span className="text-gray-900">{product.specifications.customization}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Protection:</span>
                  <span className="text-gray-900">{product.specifications.protection}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Warranty:</span>
                  <span className="text-gray-900">{product.specifications.warranty}</span>
                </div>
              </div>
            </div>
            <div className="border-t pt-4 mt-4">
              <div className="flex items-center gap-4 mb-4">
                <label className="text-sm font-medium text-gray-700">Quantity:</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={adding || added}
                className={`w-full px-6 py-3 rounded-lg transition-colors font-semibold ${
                  added
                    ? 'bg-green-600 text-white'
                    : adding
                    ? 'bg-blue-400 text-white cursor-wait'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {adding ? 'Adding to Cart...' : added ? 'Added to Cart!' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Seller Info & You May Like */}
        <div className="lg:col-span-3 space-y-6">
          {/* Seller Information */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Supplier</h3>
            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  R
                </div>
                <span className="font-semibold text-gray-900">{product.seller.name}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>🇩🇪</span>
                <span>{product.seller.location}</span>
              </div>
              {product.seller.verified && (
                <div className="flex items-center gap-2 text-green-600">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">Verified Seller</span>
                </div>
              )}
              {product.seller.worldwideShipping && (
                <div className="flex items-center gap-2 text-gray-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm">Worldwide shipping</span>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Send inquiry
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                Seller's profile
              </button>
            </div>
            <div className="mt-4">
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Save for later
              </a>
            </div>
          </div>

          {/* You may like */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="font-semibold text-gray-900 mb-4">You may like</h3>
            <div className="space-y-4">
              {product.relatedProducts.map(item => (
                <div key={item.id} className="flex gap-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">{item.name}</h4>
                    <p className="text-sm text-gray-600">
                      ${item.price} - ${item.oldPrice}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Description Tabs */}
      <div className="mt-8 bg-white rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <div className="flex flex-wrap">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="p-6">
          {activeTab === 'description' && (
            <div>
              <p className="text-gray-600 mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
              <div className="border-t pt-6">
                <h4 className="font-semibold text-gray-900 mb-4">Detailed Specifications</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Model:</span>
                    <span className="text-gray-900">{product.specifications.model}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Style:</span>
                    <span className="text-gray-900">{product.specifications.style}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Certificate:</span>
                    <span className="text-gray-900">{product.specifications.certificate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Size:</span>
                    <span className="text-gray-900">{product.specifications.size}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Memory:</span>
                    <span className="text-gray-900">{product.specifications.memory}</span>
                  </div>
                </div>
                <div className="mt-6 space-y-2">
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">Some great feature name here</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">Lorem ipsum dolor sit amet, consectetur.</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div>
              <p className="text-gray-600">Reviews will be displayed here.</p>
            </div>
          )}
          {activeTab === 'shipping' && (
            <div>
              <p className="text-gray-600">Shipping information will be displayed here.</p>
            </div>
          )}
          {activeTab === 'about-seller' && (
            <div>
              <p className="text-gray-600">Seller information will be displayed here.</p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Related products</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {product.relatedProducts.map(item => (
            <ProductCard key={item.id} product={item} />
          ))}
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

