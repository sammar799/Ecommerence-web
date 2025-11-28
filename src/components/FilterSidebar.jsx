import { useState } from 'react';

export default function FilterSidebar({ filters, onFilterChange }) {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    brands: true,
    features: true,
    price: false,
    condition: false,
    ratings: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const categories = ['Mobile accessory', 'Electronics', 'Smartphones', 'Modern tech'];
  const brands = ['Samsung', 'Apple', 'Huawei', 'Pocco', 'Lenovo'];
  const features = ['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory'];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 space-y-4">
      {/* Category Filter */}
      <div>
        <button
          onClick={() => toggleSection('category')}
          className="w-full flex justify-between items-center font-semibold text-gray-900 mb-2"
        >
          <span>Category</span>
          <svg
            className={`w-5 h-5 transition-transform ${expandedSections.category ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {expandedSections.category && (
          <ul className="space-y-2">
            {categories.map((cat, index) => (
              <li key={index}>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters?.categories?.includes(cat) || false}
                    onChange={(e) => onFilterChange('categories', cat, e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">{cat}</span>
                </label>
              </li>
            ))}
            <li>
              <a href="#" className="text-sm text-blue-600 hover:underline">See all</a>
            </li>
          </ul>
        )}
      </div>

      {/* Brands Filter */}
      <div>
        <button
          onClick={() => toggleSection('brands')}
          className="w-full flex justify-between items-center font-semibold text-gray-900 mb-2"
        >
          <span>Brands</span>
          <svg
            className={`w-5 h-5 transition-transform ${expandedSections.brands ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {expandedSections.brands && (
          <ul className="space-y-2">
            {brands.map((brand) => (
              <li key={brand}>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters?.brands?.includes(brand) || false}
                    onChange={(e) => onFilterChange('brands', brand, e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">{brand}</span>
                </label>
              </li>
            ))}
            <li>
              <a href="#" className="text-sm text-blue-600 hover:underline">See all</a>
            </li>
          </ul>
        )}
      </div>

      {/* Features Filter */}
      <div>
        <button
          onClick={() => toggleSection('features')}
          className="w-full flex justify-between items-center font-semibold text-gray-900 mb-2"
        >
          <span>Features</span>
          <svg
            className={`w-5 h-5 transition-transform ${expandedSections.features ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {expandedSections.features && (
          <ul className="space-y-2">
            {features.map((feature) => (
              <li key={feature}>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters?.features?.includes(feature) || false}
                    onChange={(e) => onFilterChange('features', feature, e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">{feature}</span>
                </label>
              </li>
            ))}
            <li>
              <a href="#" className="text-sm text-blue-600 hover:underline">See all</a>
            </li>
          </ul>
        )}
      </div>

      {/* Price Range Filter */}
      <div>
        <button
          onClick={() => toggleSection('price')}
          className="w-full flex justify-between items-center font-semibold text-gray-900 mb-2"
        >
          <span>Price range</span>
          <svg
            className={`w-5 h-5 transition-transform ${expandedSections.price ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {expandedSections.price && (
          <div className="space-y-4">
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                value={filters?.priceMin || ''}
                onChange={(e) => onFilterChange('priceMin', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              />
              <input
                type="number"
                placeholder="Max"
                value={filters?.priceMax || ''}
                onChange={(e) => onFilterChange('priceMax', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              />
            </div>
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">
              Apply
            </button>
          </div>
        )}
      </div>

      {/* Condition Filter */}
      <div>
        <button
          onClick={() => toggleSection('condition')}
          className="w-full flex justify-between items-center font-semibold text-gray-900 mb-2"
        >
          <span>Condition</span>
          <svg
            className={`w-5 h-5 transition-transform ${expandedSections.condition ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {expandedSections.condition && (
          <div className="space-y-2">
            {['Any', 'Refurbished', 'Brand new', 'Old items'].map((condition) => (
              <label key={condition} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="condition"
                  value={condition}
                  checked={filters?.condition === condition}
                  onChange={(e) => onFilterChange('condition', e.target.value)}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">{condition}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Ratings Filter */}
      <div>
        <button
          onClick={() => toggleSection('ratings')}
          className="w-full flex justify-between items-center font-semibold text-gray-900 mb-2"
        >
          <span>Ratings</span>
          <svg
            className={`w-5 h-5 transition-transform ${expandedSections.ratings ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {expandedSections.ratings && (
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <label key={rating} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters?.ratings?.includes(rating) || false}
                  onChange={(e) => onFilterChange('ratings', rating, e.target.checked)}
                  className="mr-2"
                />
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${i < rating ? 'fill-current' : 'text-gray-300'}`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

