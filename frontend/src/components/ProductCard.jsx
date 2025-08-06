import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ShoppingCart, Eye } from 'lucide-react';
import Product3DViewer from './Product3DViewer';
import '../App.css';

function ProductCard({ product, onViewDetails }) {
  const dispatch = useDispatch();
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart({ product, quantity: 1 }));
  };

  const handleViewDetails = (e) => {
    e.stopPropagation();
    onViewDetails(product);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN'
    }).format(price);
  };

  return (
    <Card className="group cursor-pointer hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-0">
        <div className="aspect-square relative overflow-hidden rounded-t-lg">
          {product.model_3d_url && !imageError ? (
            <Product3DViewer 
              modelUrl={product.model_3d_url} 
              className="w-full h-full"
            />
          ) : product.images && product.images.length > 0 ? (
            <img
              src={product.images[0].url || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400">No image</span>
            </div>
          )}
          
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={handleViewDetails}
                className="bg-white hover:bg-gray-100"
              >
                <Eye className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                onClick={handleAddToCart}
                className="bg-primary hover:bg-primary/90"
              >
                <ShoppingCart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-1 line-clamp-1">{product.name}</h3>
          <p className="text-sm text-gray-600 mb-2 line-clamp-1">
            {product.admins?.business_name || 'Unknown Seller'}
          </p>
          <div className="flex items-center justify-between">
            <span className="font-bold text-xl text-primary">
              {formatPrice(product.customer_price)}
            </span>
            <span className="text-sm text-gray-500">
              {product.stock_quantity > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ProductCard;

