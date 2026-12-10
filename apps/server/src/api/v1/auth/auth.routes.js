import express from 'express';
import * as authValidation from './auth.validation.js';
import * as authController from './auth.controller.js';
import authMiddleware from '../../../middlewares/auth.middleware.js';
import validate from '../../../middlewares/validate.middleware.js';

const router = express.Router();

router.post("/register", validate(authValidation.registerSchema), authController.register );
router.post("/login", validate(authValidation.loginSchema), authController.login);
router.post("/refresh", authController.refresh);
router.post("/logout",authMiddleware, authController.logout );

export default router;