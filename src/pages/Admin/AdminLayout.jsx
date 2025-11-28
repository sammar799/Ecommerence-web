import { Outlet, Link, useLocation } from 'react-router-dom';

export default function AdminLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-800 min-h-screen">
          <div className="p-4">
            <h2 className="text-white text-xl font-bold">Admin Panel</h2>
          </div>
          <nav className="mt-8">
            <Link
              to="/admin"
              className={`block px-4 py-3 text-gray-300 hover:bg-gray-700 ${
                location.pathname === '/admin' ? 'bg-gray-700' : ''
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/admin/products"
              className={`block px-4 py-3 text-gray-300 hover:bg-gray-700 ${
                location.pathname.includes('/admin/products') ? 'bg-gray-700' : ''
              }`}
            >
              Products
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

