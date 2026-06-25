import { motion } from 'framer-motion';
import { Eye, Edit, Trash2 } from 'lucide-react';

const ProductCard = ({ product, onView, onEdit, onDelete }) => {
  const inStock = product.stockQuantity > 0;

  return (
    <motion.div
      className="glass rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
      whileHover={{ y: -8 }}
    >
      <div className="h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-6xl">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <span>📦</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg truncate">{product.name}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
          <span
            className={`text-sm px-3 py-1 rounded-full ${
              inStock
                ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
            }`}
          >
            {inStock ? `In Stock (${product.stockQuantity})` : 'Out of Stock'}
          </span>
        </div>
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onView(product)}
            className="flex-1 flex items-center justify-center gap-1 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-lg hover:bg-blue-100 transition"
          >
            <Eye size={16} /> View
          </button>
          <button
            onClick={() => onEdit(product)}
            className="flex-1 flex items-center justify-center gap-1 py-2 bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-300 rounded-lg hover:bg-yellow-100 transition"
          >
            <Edit size={16} /> Edit
          </button>
          <button
            onClick={() => onDelete(product._id)}
            className="flex-1 flex items-center justify-center gap-1 py-2 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-lg hover:bg-red-100 transition"
          >
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;