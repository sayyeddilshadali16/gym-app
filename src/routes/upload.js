import express from "express"
import * as uploadController from "../controllers/uploadController.js"
import { upload } from "../utils/upload.js"
import { authMiddleware } from "../middlewares/auth.js"

const router = express.Router()

// Protected routes
router.post("/profile", authMiddleware, upload.single("profile"), uploadController.uploadProfile)
router.delete("/:filename", authMiddleware, uploadController.deleteProfile)

export default router
