import express from 'express';
import * as passportController from './passport.controller.js';
import auth from '../../../middlewares/auth.middleware.js';
import rbac from '../../../middlewares/rbac.middleware.js';
import validate from '../../../middlewares/validate.middleware.js';
import *as passportValidation from "./passport.validation.js"
const router = express.Router();

router.get("/interventions", auth, rbac("RECYCLER", "TECHNICIAN"), passportController.getInterventions );
router.get("/",auth, rbac("ADMIN", "AUDITOR"), validate(passportValidation.listQuerySchema, "query"), passportController.list);
router.get("/public/:upi",passportController.getPublicByUpi);
router.get("/:id",auth, passportController.getById);
router.post("/", auth, rbac("ADMIN"),validate(passportValidation.createPassportSchema),passportController.create);
router.patch("/:id", auth, rbac("ADMIN"), validate(passportValidation.updatePassportSchema), passportController.update);
router.patch("/:id/status", auth, rbac("ADMIN"), validate(passportValidation.changeStatusSchema), passportController.updateStatus);
router.post("/:id/events", auth, rbac("ADMIN", "RECYCLER", "TECHNICIAN"), validate(passportValidation.addEventSchema), passportController.addEvent);
export default router; 