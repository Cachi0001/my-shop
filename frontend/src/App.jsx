import { useState, useEffect } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import store from './store/store';
import { Button } from './components/ui/button';
import './App.css';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Mock data for testing
  useEffect(() => {
    setProducts([
      {
        id: '1',
        name: 'Sample Product 1',
        description: 'This is a sample product for testing',
        customer_price: 15000,
        admin_price: 14000,
        images: [],
        stock_quantity: 10,
        admins: { business_name: 'Test Store' }
      },
      {
        id: '2',
        name: 'Sample Product 2',
        description: 'Another sample product',
        customer_price: 25000,
        admin_price: 23000,
        images: [],
        stock_quantity: 5,
        admins: { business_name: 'Demo Store' }
      }
    ]);
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN'
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-bold text-primary">3D E-Commerce Store</h1>
            <Button variant="outline">Cart (0)</Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">Products</h2>
          <p className="text-gray-600 mt-2">Browse our collection of products</p>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading products...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400">No Image</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{product.admins.business_name}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xl text-blue-600">
                      {formatPrice(product.customer_price)}
                    </span>
                    <span className="text-sm text-gray-500">
                      {product.stock_quantity > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                  <Button className="w-full mt-3">Add to Cart</Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {products.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found</p>
            <p className="text-gray-400 mt-2">Products will appear here when the backend is connected</p>
          </div>
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;

