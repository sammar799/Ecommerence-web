import { useState } from 'react';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import ProductList from '../components/ProductList';
import ProductGrid from '../components/ProductGrid';
import Pagination from '../components/Pagination';

export default function Listing() {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [filters, setFilters] = useState({
    categories: [],
    brands: [],
    features: [],
    priceMin: '',
    priceMax: '',
    condition: 'Any',
    ratings: []
  });
  const [activeFilters, setActiveFilters] = useState([]);

  // Sample products - will be replaced with API calls in Week 2
  const allProducts = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: 'GoPro HERO6 4K Action Camera - Black',
    image: 'https://placehold.co/300x300',
    price: 99.50,
    oldPrice: 1128.00,
    rating: 7.5,
    category: 'Mobile accessory',
    brand: 'GoPro',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
  }));

  const handleFilterChange = (filterType, value, checked) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      
      if (filterType === 'categories' || filterType === 'brands' || filterType === 'features' || filterType === 'ratings') {
        if (!newFilters[filterType]) {
          newFilters[filterType] = [];
        }
        if (checked) {
          newFilters[filterType] = [...newFilters[filterType], value];
        } else {
          newFilters[filterType] = newFilters[filterType].filter(item => item !== value);
        }
      } else {
        newFilters[filterType] = value;
      }

      // Update active filters for display
      const active = [];
      if (newFilters.categories?.length > 0) {
        newFilters.categories.forEach(cat => active.push({ type: 'category', value: cat }));
      }
      if (newFilters.brands?.length > 0) {
        newFilters.brands.forEach(brand => active.push({ type: 'brand', value: brand }));
      }
      if (newFilters.features?.length > 0) {
        newFilters.features.forEach(feature => active.push({ type: 'feature', value: feature }));
      }
      if (newFilters.ratings?.length > 0) {
        newFilters.ratings.forEach(rating => active.push({ type: 'rating', value: `${rating} star` }));
      }
      setActiveFilters(active);

      return newFilters;
    });
  };

  const removeFilter = (filterType, value) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      if (filterType === 'categories' || filterType === 'brands' || filterType === 'features' || filterType === 'ratings') {
        newFilters[filterType] = newFilters[filterType].filter(item => item !== value);
      } else {
        newFilters[filterType] = filterType === 'condition' ? 'Any' : '';
      }
      return newFilters;
    });
  };

  const clearAllFilters = () => {
    setFilters({
      categories: [],
      brands: [],
      features: [],
      priceMin: '',
      priceMax: '',
      condition: 'Any',
      ratings: []
    });
    setActiveFilters([]);
  };

  // Calculate pagination
  const totalPages = Math.ceil(allProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const displayedProducts = allProducts.slice(startIndex, endIndex);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4">
        <nav className="text-sm text-gray-600">
          <span>Home</span>
          <span className="mx-2">/</span>
          <span>Clothings</span>
          <span className="mx-2">/</span>
          <span>Men's wear</span>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Summer clothing</span>
        </nav>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar - Filters */}
        <div className="lg:col-span-1">
          <FilterSidebar filters={filters} onFilterChange={handleFilterChange} />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Header with count and view toggle */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <p className="text-gray-600">
                  <span className="font-semibold text-gray-900">12,911</span> items in Mobile accessory
                </p>
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm text-gray-700">Verified only</span>
                </label>
                <select className="px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest</option>
                </select>
                <div className="flex border border-gray-300 rounded overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {activeFilters.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-4 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                {activeFilters.map((filter, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    {filter.value}
                    <button
                      onClick={() => {
                        if (filter.type === 'category') {
                          removeFilter('categories', filter.value);
                        } else if (filter.type === 'brand') {
                          removeFilter('brands', filter.value);
                        } else if (filter.type === 'feature') {
                          removeFilter('features', filter.value);
                        } else if (filter.type === 'rating') {
                          const ratingNum = parseInt(filter.value);
                          removeFilter('ratings', ratingNum);
                        }
                      }}
                      className="hover:text-blue-600"
                    >
                      ×
                    </button>
                  </span>
                ))}
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium ml-2"
                >
                  Clear all filter
                </button>
              </div>
            </div>
          )}

          {/* Products Display */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {displayedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="space-y-4 mb-8">
              {displayedProducts.map(product => (
                <ProductList key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={setItemsPerPage}
          />
        </div>
      </div>
    </div>
  );
}

