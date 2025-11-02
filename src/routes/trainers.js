import express from "express"
import * as memberTrainerController from "../controllers/memberTrainerController.js"
import { authMiddleware, authorize } from "../middlewares/auth.js"
import { USER_ROLES } from "../config/constants.js"

const router = express.Router()

// Protected routes
router.get("/", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), memberTrainerController.listTrainers)
router.get("/:trainerId", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), memberTrainerController.getTrainer)
router.put("/:trainerId", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), memberTrainerController.updateTrainer)
router.delete("/:trainerId", authMiddleware, authorize(USER_ROLES.GYM_ADMIN), memberTrainerController.deleteTrainer)

export default router
