import express from 'express';
import auth from '../../../middlewares/auth.middleware.js';
import rbac from '../../../middlewares/rbac.middleware.js';
import validate from '../../../middlewares/validate.middleware.js';
import * as productValidation from './product.validation.js';
import * as productController from './product.controller.js';

const router = express.Router();

router.post("/",auth, rbac("ADMIN"), validate(productValidation.createProductSchema), productController.create);
router.get("/", auth, rbac("ADMIN", "AUDITOR"), productController.list);
router.patch("/:id", auth, rbac("ADMIN"), validate(productValidation.updateProductSchema), productController.update);
router.get("/:id", auth, rbac("ADMIN", "AUDITOR"), productController.getProductById);

export default router;