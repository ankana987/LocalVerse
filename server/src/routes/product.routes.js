const express = require('express');
const productController = require('../controllers/product.controller');
const validateObjectId = require('../middleware/validateObjectId');

const businessProductsRouter = express.Router({ mergeParams: true });
businessProductsRouter.post(
  '/',
  validateObjectId('businessId'),
  productController.createProduct
);
businessProductsRouter.get(
  '/',
  validateObjectId('businessId'),
  productController.listProductsForBusiness
);

const productsRouter = express.Router();
productsRouter.get('/', productController.listProducts);
productsRouter.get('/:id', validateObjectId('id'), productController.getProduct);
productsRouter.put('/:id', validateObjectId('id'), productController.updateProduct);
productsRouter.delete('/:id', validateObjectId('id'), productController.deleteProduct);

module.exports = { businessProductsRouter, productsRouter };
