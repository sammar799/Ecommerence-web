export default function Projects() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Projects</h1>
        <p className="text-gray-600 mb-8">
          Explore our featured projects and collaborations with suppliers worldwide.
        </p>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Featured Projects</h2>
          <p className="text-gray-600">
            We work with suppliers and manufacturers to bring you the best products at competitive prices.
            Our projects span across various categories including electronics, clothing, home goods, and more.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Coming Soon</h2>
          <p className="text-gray-600">
            New projects and collaborations are being added regularly. Check back soon for updates!
          </p>
        </div>
      </div>
    </div>
  );
}

