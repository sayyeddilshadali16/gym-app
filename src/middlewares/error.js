import { HTTP_STATUS } from "../config/constants.js"
import { errorResponse } from "../utils/response.js"

export function errorHandler(err, req, res, next) {
  console.error("Error:", err)

  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR
  const message = err.message || "Internal Server Error"

  res.status(statusCode).json(errorResponse(message, statusCode))
}

export class AppError extends Error {
  constructor(message, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR) {
    super(message)
    this.statusCode = statusCode
  }
}
