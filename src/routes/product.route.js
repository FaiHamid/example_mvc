import express from 'express';
import * as productController from '../controllers/product.controller.js'

const router = express.Router();

router.get('/', productController.get);

router.get('/:id', productController.getOne);

router.post('/', productController.addProduct);

router.patch('/:id', productController.updateProduct);

router.patch('/', productController.updateProduct);

router.delete('/:id', productController.deleteProduct);

export default router;