import express from "express"
import * as memberTrainerController from "../controllers/memberTrainerController.js"
import { authMiddleware, authorize } from "../middlewares/auth.js"
import { USER_ROLES } from "../config/constants.js"

const router = express.Router()

// Protected routes
router.get("/:memberId", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), memberTrainerController.getMember)
router.put("/:memberId", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), memberTrainerController.updateMember)
router.delete("/:memberId", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), memberTrainerController.deleteMember)
router.get(
  "/:memberId/payments",
  authMiddleware,
  authorize(USER_ROLES.GYM_ADMIN),
  memberTrainerController.getMemberPayments,
)

export default router
