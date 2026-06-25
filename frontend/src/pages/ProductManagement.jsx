import { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductGrid from '../components/products/ProductGrid';
import ProductForm from '../components/products/ProductForm';
import DeleteModal from '../components/products/DeleteModal';
import ProductDetailsModal from '../components/products/ProductDetailsModal';
import { Plus } from 'lucide-react';

const ProductManagement = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editingProduct, setEditingProduct] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);

  const handleAdd = () => { setEditingProduct(null); setIsFormOpen(true); };
  const handleEdit = (p) => { setEditingProduct(p); setIsFormOpen(true); };
  const handleDelete = (id) => setDeleteId(id);
  const handleView = (p) => setViewingProduct(p);

  const handleFormSubmit = async (data) => {
    if (editingProduct) await updateProduct(editingProduct._id, data);
    else await addProduct(data);
    setIsFormOpen(false); setEditingProduct(null);
  };
  const handleDeleteConfirm = async () => { await deleteProduct(deleteId); setDeleteId(null); };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold gradient-text">Product Management</h1>
        <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
          <Plus size={20} /> Add Product
        </button>
      </div>
      <ProductGrid
        products={products}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold gradient-text mb-4">
              {editingProduct ? 'Edit Product' : 'Add Product'}
            </h2>
            <ProductForm
              product={editingProduct}
              onSubmit={handleFormSubmit}
              onCancel={() => { setIsFormOpen(false); setEditingProduct(null); }}
            />
          </div>
        </div>
      )}
      <DeleteModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        productName={products.find((p) => p._id === deleteId)?.name || 'product'}
      />
      <ProductDetailsModal
        isOpen={!!viewingProduct}
        onClose={() => setViewingProduct(null)}
        product={viewingProduct}
      />
    </div>
  );
};

export default ProductManagement;