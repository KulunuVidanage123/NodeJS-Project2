// src/services/product.service.ts
import { Product } from '../models/product.model';

// Get all (with pagination & search)
export const getAllProducts = async (query: any = {}) => {
  const { page = 1, limit = 10, search = '' } = query;
  const skip = (Number(page) - 1) * Number(limit);
  const searchQuery: any = {};

  if (search) {
    searchQuery.name = { $regex: search, $options: 'i' };
  }

  const products = await Product.find(searchQuery).skip(skip).limit(Number(limit));
  const total = await Product.countDocuments(searchQuery);

  return {
    products,
    total,
    totalPages: Math.ceil(total / Number(limit)),
    currentPage: Number(page),
  };
};

// Get one by ID
export const getProductById = async (id: string) => {
  const product = await Product.findById(id);
  if (!product) throw new Error('Product not found');
  return product;
};

// Create
export const createProduct = async (data: any) => {
  const product = new Product(data);
  return await product.save();
};

// Update
export const updateProduct = async (id: string, data: any) => {
  const product = await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!product) throw new Error('Product not found');
  return product;
};

// Delete
export const deleteProduct = async (id: string) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) throw new Error('Product not found');
  return product;
};