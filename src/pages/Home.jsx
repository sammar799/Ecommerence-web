import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 13,
    minutes: 34,
    seconds: 56
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Sample data - will be replaced with API calls in Week 2
  const categories = [
    'Automobiles',
    'Clothes and wear',
    'Home interiors',
    'Computer and tech',
    'Tools, equipments',
    'Sports and outdoor',
    'Animal and pets',
    'Machinery tools',
    'More category'
  ];

  const dealsProducts = [
    { id: 1, name: 'Smartwatch', image: './public/images/signpost-235079.jpg', price: 99.50, oldPrice: 1128.00, rating: 7.5, discount: 25 },
    { id: 2, name: 'Laptop', image: 'https://placehold.co/200x200', price: 99.50, oldPrice: 1128.00, rating: 7.5, discount: 15 },
    { id: 3, name: 'GoPro Camera', image: 'https://placehold.co/200x200', price: 99.50, oldPrice: 1128.00, rating: 7.5, discount: 40 },
    { id: 4, name: 'Headphones', image: 'https://placehold.co/200x200', price: 99.50, oldPrice: 1128.00, rating: 7.5, discount: 25 },
    { id: 5, name: 'DSLR Camera', image: 'https://placehold.co/200x200', price: 99.50, oldPrice: 1128.00, rating: 7.5, discount: 25 }
  ];

  const homeProducts = [
    { id: 1, name: 'Soft chairs', image: 'https://placehold.co/200x200', price: 19 },
    { id: 2, name: 'Sofa & chair', image: 'https://placehold.co/200x200', price: 19 },
    { id: 3, name: 'Kitchen dishes', image: 'https://placehold.co/200x200', price: 19 },
    { id: 4, name: 'Smart watches', image: 'https://placehold.co/200x200', price: 19 },
    { id: 5, name: 'Kitchen mixer', image: 'https://placehold.co/200x200', price: 100 },
    { id: 6, name: 'Blenders', image: 'https://placehold.co/200x200', price: 39 },
    { id: 7, name: 'Home appliance', image: 'https://placehold.co/200x200', price: 19 },
    { id: 8, name: 'Coffee maker', image: 'https://placehold.co/200x200', price: 10 }
  ];

  const electronicsProducts = [
    { id: 1, name: 'Smart watches', image: 'https://placehold.co/200x200', price: 19 },
    { id: 2, name: 'Cameras', image: 'https://placehold.co/200x200', price: 89 },
    { id: 3, name: 'Headphones', image: 'https://placehold.co/200x200', price: 10 },
    { id: 4, name: 'Smart watches', image: 'https://placehold.co/200x200', price: 90 },
    { id: 5, name: 'Gaming set', image: 'https://placehold.co/200x200', price: 35 },
    { id: 6, name: 'Laptops & PC', image: 'https://placehold.co/200x200', price: 340 },
    { id: 7, name: 'Smartphones', image: 'https://placehold.co/200x200', price: 19 },
    { id: 8, name: 'Electric kattle', image: 'https://placehold.co/200x200', price: 240 }
  ];

  const recommendedProducts = [
    { id: 1, name: 'T-shirts with multiple colors, for men', image: 'https://placehold.co/200x200', price: 10.30 },
    { id: 2, name: 'Jeans shorts for men blue color', image: 'https://placehold.co/200x200', price: 10.30 },
    { id: 3, name: 'Brown winter coat medium size', image: 'https://placehold.co/200x200', price: 12.50 },
    { id: 4, name: 'Jeans bag for travel for men', image: 'https://placehold.co/200x200', price: 34.00 },
    { id: 5, name: 'Leather wallet', image: 'https://placehold.co/200x200', price: 99.00 },
    { id: 6, name: 'Canon camera black, 100x zoom', image: 'https://placehold.co/200x200', price: 9.99 },
    { id: 7, name: 'Headset for gaming with mic', image: 'https://placehold.co/200x200', price: 8.99 },
    { id: 8, name: 'Smartwatch silver color modern', image: 'https://placehold.co/200x200', price: 10.30 },
    { id: 9, name: 'Blue wallet for men leather metarfial', image: 'https://placehold.co/200x200', price: 10.30 },
    { id: 10, name: 'Jeans bag for travel for men', image: 'https://placehold.co/200x200', price: 80.95 }
  ];

  const suppliers = [
    { country: 'Arabic Emirates', url: 'shopname.ae', flag: '🇦🇪' },
    { country: 'Australia', url: 'shopname.au', flag: '🇦🇺' },
    { country: 'United States', url: 'shopname.us', flag: '🇺🇸' },
    { country: 'Russia', url: 'shopname.ru', flag: '🇷🇺' },
    { country: 'Italy', url: 'shopname.it', flag: '🇮🇹' },
    { country: 'Denmark', url: 'denmark.com.dk', flag: '🇩🇰' },
    { country: 'France', url: 'shopname.com.fr', flag: '🇫🇷' },
    { country: 'China', url: 'shopname.cn', flag: '🇨🇳' },
    { country: 'Great Britain', url: 'shopname.co.uk', flag: '🇬🇧' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Categories */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Category Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
              <ul className="space-y-2">
                {categories.map((category, index) => (
                  <li key={index}>
                    <Link 
                      to="/listing" 
                      className={`block py-2 px-3 rounded transition-colors ${
                        index === 0 
                          ? 'bg-blue-600 text-white' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Hero Banner */}
          <div className="lg:col-span-3 relative bg-gradient-to-r from-teal-100 to-blue-100 rounded-lg p-8 md:p-12 overflow-hidden">
            <div className="relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    Latest trending Electronic items
                  </h1>
                  <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    Learn more
                  </button>
                </div>
                <div className="lg:col-span-1">
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </div>
                      <h3 className="font-semibold text-gray-900">Hi, user let's get started</h3>
                    </div>
                    <div className="space-y-2 mb-4">
                      <Link
                        to="/register"
                        className="block w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center font-medium text-sm"
                      >
                        Join now
                      </Link>
                      <Link
                        to="/login"
                        className="block w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center font-medium text-sm"
                      >
                        Log in
                      </Link>
                    </div>
                    <div className="space-y-2">
                      <button className="w-full px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium text-center">
                        Get US $10 off with a new supplier
                      </button>
                      <button className="w-full px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium text-center">
                        Send quotes with supplier preferences
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:block">
              <div className="h-full flex items-center justify-end pr-8">
                <div className="relative">
                  <img src="https://placehold.co/300x300" alt="Electronics" className="opacity-20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deals and Offers Section */}
      <div className="bg-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Deals and offers</h2>
              <p className="text-gray-600">Hygiene equipments</p>
            </div>
            <div className="mt-4 md:mt-0 flex gap-4 text-sm">
              <div className="bg-gray-100 px-4 py-2 rounded">
                <span className="text-gray-600">Days</span>
                <p className="text-xl font-bold text-gray-900">{String(timeLeft.days).padStart(2, '0')}</p>
              </div>
              <div className="bg-gray-100 px-4 py-2 rounded">
                <span className="text-gray-600">Hour</span>
                <p className="text-xl font-bold text-gray-900">{String(timeLeft.hours).padStart(2, '0')}</p>
              </div>
              <div className="bg-gray-100 px-4 py-2 rounded">
                <span className="text-gray-600">Min</span>
                <p className="text-xl font-bold text-gray-900">{String(timeLeft.minutes).padStart(2, '0')}</p>
              </div>
              <div className="bg-gray-100 px-4 py-2 rounded">
                <span className="text-gray-600">Sec</span>
                <p className="text-xl font-bold text-gray-900">{String(timeLeft.seconds).padStart(2, '0')}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {dealsProducts.map(product => (
              <div key={product.id} className="relative">
                <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold z-10">
                  -{product.discount}%
                </div>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Home and Outdoor Section */}
      <div className="bg-amber-50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Home and outdoor</h2>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Source now
              </button>
              <div className="mt-6">
                <img src="https://placehold.co/300x400" alt="Home interior" className="rounded-lg" />
              </div>
            </div>
            <div className="md:col-span-3">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {homeProducts.map(product => (
                  <div key={product.id} className="bg-white rounded-lg shadow-md p-4">
                    <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded mb-2" />
                    <h3 className="text-sm font-semibold text-gray-800 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-600">From USD {product.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Consumer Electronics Section */}
      <div className="bg-purple-50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Consumer electronics and gadgets</h2>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Source now
              </button>
              <div className="mt-6">
                <img src="https://placehold.co/300x400" alt="Electronics" className="rounded-lg" />
              </div>
            </div>
            <div className="md:col-span-3">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {electronicsProducts.map(product => (
                  <div key={product.id} className="bg-white rounded-lg shadow-md p-4">
                    <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded mb-2" />
                    <h3 className="text-sm font-semibold text-gray-800 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-600">From USD {product.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Request to Suppliers Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="text-white">
              <h2 className="text-3xl font-bold mb-4">An easy way to send requests to all suppliers</h2>
              <p className="text-blue-100 mb-6">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Send quote to suppliers</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="What item you need?"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  placeholder="Type more details"
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Quantity"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Pcs</option>
                    <option>Kg</option>
                    <option>Liters</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Send inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Items Section */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recommended items</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {recommendedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* Our Extra Services Section */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our extra services</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Source from Industry Hubs</h3>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Customize Your Products</h3>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Fast, reliable shipping by ocean or air</h3>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Product monitoring and inspection</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Suppliers by Region Section */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Suppliers by region</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {suppliers.map((supplier, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 text-center hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-4xl mb-2">{supplier.flag}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{supplier.country}</h3>
                <p className="text-sm text-gray-600">{supplier.url}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

