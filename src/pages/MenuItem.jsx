import { Link } from 'react-router-dom';

export default function MenuItem() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Menu Item</h1>
        <p className="text-gray-600 mb-8">
          This is a placeholder page for additional menu items.
        </p>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Additional Information</h2>
          <p className="text-gray-600 mb-4">
            This section can be customized with additional content, features, or information
            relevant to your e-commerce platform.
          </p>
          <div className="mt-6">
            <Link
              to="/"
              className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

