import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import SkeletonCard from '../components/common/SkeletonCard';
import ThemeToggle from '../components/common/ThemeToggle';
import ProductDetailsModal from '../components/products/ProductDetailsModal';
import Footer from '../components/common/Footer';  // <-- ADD THIS

const PublicShowcase = () => {
  const { products, loading, fetchProducts } = useProducts();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('newest');
  const [categories, setCategories] = useState([]);
  const [viewingProduct, setViewingProduct] = useState(null);

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (category) params.category = category;
    if (sort) params.sort = sort;
    fetchProducts(params);
  }, [search, category, sort]);

  useEffect(() => {
    if (products.length) {
      const cats = [...new Set(products.map((p) => p.category))];
      setCategories(cats);
    }
  }, [products]);

  return (
    <div className="min-h-screen bg-brand-silver dark:bg-brand-darkBg transition-colors flex flex-col">
      {/* Hero */}
      <section className="relative hero-gradient text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200')] opacity-10 bg-cover bg-center"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Premium Products
          </motion.h1>
          <p className="text-lg md:text-xl opacity-90">
            Discover our curated collection of high-quality furniture
          </p>
          <div className="mt-6 flex justify-center">
            <ThemeToggle />
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 py-8 flex-1">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between glass p-4 rounded-xl shadow-sm">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-brown dark:text-brand-gold" size={18} />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg bg-white/50 dark:bg-brand-darkBg/80 border-brand-silver dark:border-brand-brown/30 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/30 outline-none transition"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <select
              className="px-4 py-2 border rounded-lg bg-white/50 dark:bg-brand-darkBg/80 border-brand-silver dark:border-brand-brown/30 focus:border-brand-gold outline-none transition"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              className="px-4 py-2 border rounded-lg bg-white/50 dark:bg-brand-darkBg/80 border-brand-silver dark:border-brand-brown/30 focus:border-brand-gold outline-none transition"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {products.map((product, i) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-48 bg-brand-silver dark:bg-brand-brownDark flex items-center justify-center text-6xl">
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
                  ) : (
                    <span>📦</span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg truncate text-gray-800 dark:text-brand-warmWhite">{product.name}</h3>
                  <p className="text-sm text-brand-brownLight dark:text-brand-goldLight">{product.category}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-2xl font-bold gradient-text">${product.price.toFixed(2)}</span>
                    <span className={`text-sm px-3 py-1 rounded-full ${
                      product.stockQuantity > 0
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                    }`}>
                      {product.stockQuantity > 0 ? `In Stock (${product.stockQuantity})` : 'Out of Stock'}
                    </span>
                  </div>
                  <button
                    onClick={() => setViewingProduct(product)}
                    className="w-full mt-4 flex items-center justify-center gap-2 py-2 btn-primary"
                  >
                    <Eye size={16} /> View Details
                  </button>
                </div>
              </motion.div>
            ))}
            {products.length === 0 && (
              <div className="col-span-full text-center py-16">
                <div className="text-6xl mb-4">📦</div>
                <h3 className="text-xl font-semibold">No products found</h3>
                <p className="text-gray-500">Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <Footer />  {/* <-- ADD THIS */}

      {/* Product Details Modal */}
      <ProductDetailsModal
        isOpen={!!viewingProduct}
        onClose={() => setViewingProduct(null)}
        product={viewingProduct}
      />
    </div>
  );
};

export default PublicShowcase;