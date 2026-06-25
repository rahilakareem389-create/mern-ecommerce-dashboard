import { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import StatsCard from '../components/common/StatsCard';
import { Package, Tag, AlertCircle, DollarSign, Plus, Edit, Trash, Eye } from 'lucide-react';
import ProductForm from '../components/products/ProductForm';
import DeleteModal from '../components/products/DeleteModal';
import ProductDetailsModal from '../components/products/ProductDetailsModal';

const Dashboard = () => {
  const { products, stats, loading, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editingProduct, setEditingProduct] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);

  // Stats cards with brand color mapping
  const cards = [
    { title: 'Total Products', value: stats?.totalProducts || 0, icon: Package, color: 'bg-brand-brown' },
    { title: 'Categories', value: stats?.totalCategories || 0, icon: Tag, color: 'bg-brand-brownLight' },
    { title: 'Out of Stock', value: stats?.outOfStock || 0, icon: AlertCircle, color: 'bg-brand-gold' },
    { title: 'Inventory Value', value: `$${stats?.inventoryValue?.toFixed(2) || '0.00'}`, icon: DollarSign, color: 'bg-brand-brownDark' },
  ];

  const handleAdd = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
  };

  const handleView = (product) => {
    setViewingProduct(product);
  };

  const handleFormSubmit = async (data) => {
    if (editingProduct) {
      await updateProduct(editingProduct._id, data);
    } else {
      await addProduct(data);
    }
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteConfirm = async () => {
    await deleteProduct(deleteId);
    setDeleteId(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-gold mx-auto"></div>
          <p className="mt-4 text-brand-brown dark:text-brand-warmWhite">Loading stats...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold gradient-text">Dashboard</h1>
        <button
          onClick={handleAdd}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} /> Add Product
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card) => (
          <StatsCard key={card.title} {...card} />
        ))}
      </div>

      {/* Products Table */}
      <div className="glass rounded-xl p-6 shadow">
        <h2 className="text-xl font-semibold mb-4 text-brand-brown dark:text-brand-gold">All Products</h2>
        <div className="overflow-x-auto">
          <table className="table-brand w-full">
            <thead>
              <tr>
                <th className="py-2 px-3">Name</th>
                <th className="py-2 px-3">Category</th>
                <th className="py-2 px-3">Price</th>
                <th className="py-2 px-3">Stock</th>
                <th className="py-2 px-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td className="py-2 px-3 font-medium">{product.name}</td>
                  <td className="py-2 px-3">
                    <span className="px-2 py-1 bg-brand-brown/10 dark:bg-brand-gold/10 text-brand-brown dark:text-brand-gold rounded-full text-sm">
                      {product.category}
                    </span>
                  </td>
                  <td className="py-2 px-3 font-semibold text-brand-brown dark:text-brand-gold">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="py-2 px-3">
                    <span className={product.stockQuantity > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                      {product.stockQuantity}
                    </span>
                  </td>
                  <td className="py-2 px-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleView(product)}
                        className="p-1.5 bg-brand-brown/10 dark:bg-brand-gold/20 text-brand-brown dark:text-brand-gold rounded hover:bg-brand-brown/20 transition"
                        title="View"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => handleEdit(product)}
                        className="p-1.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded hover:bg-yellow-200 transition"
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="p-1.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded hover:bg-red-200 transition"
                        title="Delete"
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-gray-500 dark:text-gray-400">
                    <div className="text-4xl mb-2">📦</div>
                    No products found. Add a new product!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold gradient-text mb-4">
              {editingProduct ? 'Edit Product' : 'Add Product'}
            </h2>
            <ProductForm
              product={editingProduct}
              onSubmit={handleFormSubmit}
              onCancel={() => {
                setIsFormOpen(false);
                setEditingProduct(null);
              }}
            />
          </div>
        </div>
      )}

      {/* Delete Modal */}
      <DeleteModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        productName={products.find((p) => p._id === deleteId)?.name || 'product'}
      />

      {/* Product Details Modal */}
      <ProductDetailsModal
        isOpen={!!viewingProduct}
        onClose={() => setViewingProduct(null)}
        product={viewingProduct}
      />
    </div>
  );
};

export default Dashboard;