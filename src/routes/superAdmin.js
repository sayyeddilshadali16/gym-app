import express from "express"
import * as superAdminController from "../controllers/superAdminController.js"
import { authMiddleware, authorize } from "../middlewares/auth.js"
import { USER_ROLES } from "../config/constants.js"

const router = express.Router()

// Public routes
router.post("/register", superAdminController.registerSuperAdmin)
router.post("/login", superAdminController.loginSuperAdmin)

// Protected routes
router.post("/gyms", authMiddleware, authorize(USER_ROLES.SUPER_ADMIN), superAdminController.createGym)
router.get("/gyms", authMiddleware, authorize(USER_ROLES.SUPER_ADMIN), superAdminController.listGyms)
router.post("/gym-admins", authMiddleware, authorize(USER_ROLES.SUPER_ADMIN), superAdminController.createGymAdmin)

export default router
