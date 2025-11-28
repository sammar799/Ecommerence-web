import { useAuth } from '../../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600">Welcome, {user?.name}!</p>
        <p className="text-gray-600 mt-2">This is the admin dashboard. Use the sidebar to navigate to different sections.</p>
      </div>
    </div>
  );
}

