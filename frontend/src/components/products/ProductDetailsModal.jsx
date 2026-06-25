import { X, Package, Tag, DollarSign, Box, Calendar, FileText, Image } from 'lucide-react';

const ProductDetailsModal = ({ isOpen, onClose, product }) => {
  if (!isOpen || !product) return null;

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fadeIn">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
              <Package className="text-indigo-600 dark:text-indigo-300" size={24} />
            </div>
            <h2 className="text-2xl font-bold gradient-text">Product Details</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Product Image */}
        <div className="p-6 border-b dark:border-gray-700">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
            <Image size={16} /> Product Image
          </div>
          <div className="h-56 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center overflow-hidden">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="text-6xl">📦</div>
            )}
          </div>
        </div>

        {/* Details Grid */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <div className="col-span-2">
              <label className="text-sm text-gray-500 dark:text-gray-400 font-medium">Product Name</label>
              <p className="text-xl font-semibold mt-1">{product.name}</p>
            </div>

            {/* Category */}
            <div>
              <label className="text-sm text-gray-500 dark:text-gray-400 font-medium flex items-center gap-1">
                <Tag size={14} /> Category
              </label>
              <p className="text-lg mt-1">
                <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm">
                  {product.category}
                </span>
              </p>
            </div>

            {/* Price */}
            <div>
              <label className="text-sm text-gray-500 dark:text-gray-400 font-medium flex items-center gap-1">
                <DollarSign size={14} /> Price
              </label>
              <p className="text-2xl font-bold gradient-text mt-1">${product.price.toFixed(2)}</p>
            </div>

            {/* Stock */}
            <div>
              <label className="text-sm text-gray-500 dark:text-gray-400 font-medium flex items-center gap-1">
                <Box size={14} /> Stock Quantity
              </label>
              <p className="text-lg font-semibold mt-1">
                <span className={product.stockQuantity > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                  {product.stockQuantity} {product.stockQuantity > 0 ? 'in stock' : 'out of stock'}
                </span>
              </p>
            </div>

            {/* Status */}
            <div>
              <label className="text-sm text-gray-500 dark:text-gray-400 font-medium">Status</label>
              <p className="mt-1">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  product.stockQuantity > 0
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                }`}>
                  {product.stockQuantity > 0 ? '✅ In Stock' : '❌ Out of Stock'}
                </span>
              </p>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-sm text-gray-500 dark:text-gray-400 font-medium flex items-center gap-1">
              <FileText size={14} /> Description
            </label>
            <p className="mt-1 text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg">
              {product.description || 'No description available.'}
            </p>
          </div>

          {/* Timestamps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t dark:border-gray-700">
            <div>
              <label className="text-sm text-gray-500 dark:text-gray-400 font-medium flex items-center gap-1">
                <Calendar size={14} /> Created At
              </label>
              <p className="text-sm mt-1">{formatDate(product.createdAt)}</p>
            </div>
            <div>
              <label className="text-sm text-gray-500 dark:text-gray-400 font-medium flex items-center gap-1">
                <Calendar size={14} /> Last Updated
              </label>
              <p className="text-sm mt-1">{formatDate(product.updatedAt)}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t dark:border-gray-700 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsModal;