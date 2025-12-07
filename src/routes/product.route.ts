// src/routes/product.route.ts
import { Router } from 'express';
import * as productController from '../controllers/product.controller';
import { validateRequest } from '../middlewares/validation.middleware';
import {
  createProductSchema,
  updateProductSchema,
  getProductSchema,
  paginationSchema,
} from '../validations/product.validation';

const productRouter = Router();

// Validate query for GET / (pagination + search)
productRouter.get(
  '/',
  validateRequest(paginationSchema),
  productController.getAllProducts
);

// Validate params for GET /:id
productRouter.get(
  '/:id',
  validateRequest(getProductSchema),
  productController.getProductById
);

// Validate body for POST /
productRouter.post(
  '/',
  validateRequest(createProductSchema),
  productController.createProduct
);

// Validate params + body for PUT /:id
productRouter.put(
  '/:id',
  validateRequest(updateProductSchema.extend({ params: getProductSchema.shape })),
  productController.updateProduct
);

// Validate params for DELETE /:id
productRouter.delete(
  '/:id',
  validateRequest(getProductSchema),
  productController.deleteProduct
);

export default productRouter;