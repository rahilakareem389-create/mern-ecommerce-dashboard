import Product from '../models/Product.js';

// @desc    Create a product
// @route   POST /api/products
export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    console.error('Create product error:', error);
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all products with search, filter, sort
// @route   GET /api/products
export const getProducts = async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    let filter = {};

    // Search filter
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    // Category filter
    if (category) {
      filter.category = category;
    }

    // Sort options
    let sortOption = {};
    if (sort === 'price-low') sortOption.price = 1;
    else if (sort === 'price-high') sortOption.price = -1;
    else if (sort === 'newest') sortOption.createdAt = -1;

    const products = await Product.find(filter).sort(sortOption);
    res.json(products);
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error('Get product by id error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.json(updated);
  } catch (error) {
    console.error('Update product error:', error);
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard stats
// @route   GET /api/products/stats
export const getStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const categories = await Product.distinct('category');
    const outOfStock = await Product.countDocuments({ stockQuantity: 0 });

    // Inventory value aggregation (safe with fallback)
    let inventoryValue = 0;
    try {
      const invResult = await Product.aggregate([
        { $group: { _id: null, total: { $sum: { $multiply: ['$price', '$stockQuantity'] } } } }
      ]);
      inventoryValue = invResult[0]?.total || 0;
    } catch (aggErr) {
      console.warn('Inventory aggregation failed:', aggErr.message);
    }

    // Category data aggregation (safe with fallback)
    let categoryData = [];
    try {
      categoryData = await Product.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } }
      ]);
    } catch (aggErr) {
      console.warn('Category aggregation failed:', aggErr.message);
    }

    // Recent products
    const recent = await Product.find().sort({ createdAt: -1 }).limit(5);

    res.json({
      totalProducts,
      totalCategories: categories.length,
      outOfStock,
      inventoryValue: Number(inventoryValue),
      categoryData,
      recent,
    });
  } catch (error) {
    console.error('Stats error:', error);
    // Return default stats instead of crashing
    res.status(200).json({
      totalProducts: 0,
      totalCategories: 0,
      outOfStock: 0,
      inventoryValue: 0,
      categoryData: [],
      recent: [],
    });
  }
};