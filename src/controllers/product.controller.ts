// src/controllers/product.controller.ts
import { Request, Response } from 'express';
import * as productService from '../services/product.service';
import { SUCCESS, ERROR } from '../utils/helper';

// GET /api/products → paginated + search
export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const result = await productService.getAllProducts(req.query);
    SUCCESS(res, { code: 200, message: 'Products fetched successfully' }, result);
  } catch (err: any) {
    ERROR(res, { statusCode: 500, message: err.message });
  }
};

// GET /api/products/:id
export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await productService.getProductById(req.params.id);
    SUCCESS(res, { code: 200, message: 'Product fetched' }, product);
  } catch (err: any) {
    ERROR(res, { statusCode: 404, message: err.message });
  }
};

// POST /api/products
export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = await productService.createProduct(req.body);
    SUCCESS(res, { code: 201, message: 'Product created successfully' }, product);
  } catch (err: any) {
    ERROR(res, { statusCode: 400, message: err.message });
  }
};

// PUT /api/products/:id
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);
    SUCCESS(res, { code: 200, message: 'Product updated successfully' }, product);
  } catch (err: any) {
    if (err.message === 'Product not found') {
      ERROR(res, { statusCode: 404, message: err.message });
    } else {
      ERROR(res, { statusCode: 400, message: err.message });
    }
  }
};

// DELETE /api/products/:id
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    await productService.deleteProduct(req.params.id);
    SUCCESS(res, { code: 200, message: 'Product deleted successfully' }, null);
  } catch (err: any) {
    ERROR(res, { statusCode: 404, message: err.message });
  }
};