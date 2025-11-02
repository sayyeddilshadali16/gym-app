import express from "express"
import * as memberTrainerController from "../controllers/memberTrainerController.js"
import { authMiddleware, authorize } from "../middlewares/auth.js"
import { USER_ROLES } from "../config/constants.js"

const router = express.Router()

// Protected routes
router.get("/", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), memberTrainerController.getGymMembershipPlans)
router.put("/:planId", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), memberTrainerController.updateMembershipPlan)
router.delete("/:planId", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), memberTrainerController.deleteMembershipPlan)

export default router
