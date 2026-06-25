import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import connectDB from '../config/db.js';

dotenv.config();
connectDB();

const products = [
  { name: 'Modern Wooden Dining Table', category: 'Tables', price: 499.99, description: 'Elegant 6-seater dining table', imageUrl: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=400', stockQuantity: 8 },
  { name: 'Ergonomic Office Chair', category: 'Chairs', price: 249.00, description: 'Premium mesh back office chair', imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400', stockQuantity: 15 },
  { name: 'Luxury King Size Bed', category: 'Beds', price: 899.00, description: 'Upholstered king size bed', imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400', stockQuantity: 5 },
  { name: 'Minimalist Bookshelf', category: 'Shelves', price: 179.50, description: '5-tier ladder bookshelf', imageUrl: 'https://images.unsplash.com/photo-1594620302200-9a762244a3bc?w=400', stockQuantity: 10 },
  { name: 'Scandinavian Coffee Table', category: 'Tables', price: 329.00, description: 'Round coffee table', imageUrl: 'https://images.unsplash.com/photo-1532372320978-9b4d4c1f9e5a?w=400', stockQuantity: 6 },
  { name: 'Leather Recliner Sofa', category: 'Sofas', price: 1299.00, description: '3-seater genuine leather sofa', imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400', stockQuantity: 4 },
  { name: 'Adjustable Standing Desk', category: 'Desks', price: 449.00, description: 'Electric height-adjustable desk', imageUrl: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=400', stockQuantity: 7 },
  { name: 'Velvet Accent Chair', category: 'Chairs', price: 199.99, description: 'Luxurious velvet armchair', imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400', stockQuantity: 9 },
  { name: 'Rustic Wall Shelf', category: 'Shelves', price: 89.99, description: 'Handcrafted wooden wall shelf', imageUrl: 'https://images.unsplash.com/photo-1526822096852-d3162a792f0f?w=400', stockQuantity: 20 },
  { name: 'Compact Sofa Bed', category: 'Sofas', price: 749.00, description: 'Convertible sofa bed with storage', imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400', stockQuantity: 3 },
  { name: 'Nightstand with Drawer', category: 'Storage', price: 129.00, description: 'Solid wood nightstand', imageUrl: 'https://images.unsplash.com/photo-1532372320978-9b4d4c1f9e5a?w=400', stockQuantity: 12 },
  { name: 'Dining Bench Set', category: 'Tables', price: 259.00, description: 'Set of 2 wooden benches', imageUrl: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=400', stockQuantity: 5 },
];

const seed = async () => {
  try {
    await Product.deleteMany({});
    console.log('🧹 Existing products cleared.');
    await Product.insertMany(products);
    console.log(`✅ ${products.length} furniture products added to database!`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seed();