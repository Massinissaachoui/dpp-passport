import express from 'express';
import auth from '../../../middlewares/auth.middleware.js';
import rbac from '../../../middlewares/rbac.middleware.js';
import validate from '../../../middlewares/validate.middleware.js';
import * as roleRequestValidation from './roleRequest.validation.js';
import * as roleRequestController from './roleRequest.controller.js';

const router = express.Router();

router.post("/", auth, rbac("CONSUMER"), validate(roleRequestValidation.createRoleRequestSchema),roleRequestController.create);
router.get("/me", auth, roleRequestController.findMine);
router.get("/", auth, rbac("ADMIN"), validate(roleRequestValidation.listQuerySchema, "query"), roleRequestController.list)
router.patch("/:id", auth, rbac("ADMIN"), validate(roleRequestValidation.decisionSchema), roleRequestController.decide);
export default router;