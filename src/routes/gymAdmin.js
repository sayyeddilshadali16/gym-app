import express from "express"
import * as gymAdminController from "../controllers/gymAdminController.js"
import { authMiddleware, authorize } from "../middlewares/auth.js"
import { USER_ROLES } from "../config/constants.js"

const router = express.Router()

// Public route
router.post("/login", gymAdminController.loginGymAdmin)

// Protected routes
router.get("/:gymId/members", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), gymAdminController.listMembers)
router.post("/:gymId/members", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), gymAdminController.createMember)
router.post("/:gymId/trainers", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), gymAdminController.createTrainer)
router.post(
  "/:gymId/membership-plans",
  authMiddleware,
  authorize(USER_ROLES.GYM_ADMIN),
  gymAdminController.createMembershipPlan,
)
router.post("/:gymId/payments", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), gymAdminController.recordPayment)
router.post("/:gymId/products", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), gymAdminController.createProduct)

export default router
