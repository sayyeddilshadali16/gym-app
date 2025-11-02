import path from "path"
import fs from "fs"
import { HTTP_STATUS } from "../config/constants.js"
import { successResponse } from "../utils/response.js"
import { AppError } from "../middlewares/error.js"

export async function uploadProfile(req, res, next) {
  try {
    if (!req.file) {
      throw new AppError("No file uploaded", HTTP_STATUS.BAD_REQUEST)
    }

    // Create a public URL for the uploaded file
    const fileUrl = `/uploads/${req.file.filename}`

    res.status(HTTP_STATUS.CREATED).json(
      successResponse(
        {
          url: fileUrl,
          filename: req.file.filename,
          size: req.file.size,
          mimetype: req.file.mimetype,
        },
        "File uploaded successfully",
        HTTP_STATUS.CREATED,
      ),
    )
  } catch (error) {
    // Clean up uploaded file if there's an error
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error("Error deleting file:", err)
      })
    }
    next(error)
  }
}

export async function deleteProfile(req, res, next) {
  try {
    const { filename } = req.params

    // Security: ensure filename doesn't contain path traversal characters
    if (filename.includes("..") || filename.includes("/")) {
      throw new AppError("Invalid filename", HTTP_STATUS.BAD_REQUEST)
    }

    const filePath = path.join(process.cwd(), "uploads", filename)

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath)
      return res.json(successResponse({ filename }, "File deleted successfully"))
    }

    throw new AppError("File not found", HTTP_STATUS.NOT_FOUND)
  } catch (error) {
    next(error)
  }
}
