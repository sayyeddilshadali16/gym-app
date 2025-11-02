import { verifyToken } from "../utils/auth.js"
import { HTTP_STATUS } from "../config/constants.js"
import { AppError } from "./error.js"

export function authMiddleware(req, res, next) {
  try {
    const token = req.headers.authorization?.split(" ")[1]

    if (!token) {
      throw new AppError("No authorization token provided", HTTP_STATUS.UNAUTHORIZED)
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      throw new AppError("Invalid or expired token", HTTP_STATUS.UNAUTHORIZED)
    }

    req.user = decoded
    next()
  } catch (error) {
    next(error)
  }
}

export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError("User not authenticated", HTTP_STATUS.UNAUTHORIZED))
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError("Insufficient permissions", HTTP_STATUS.FORBIDDEN))
    }

    next()
  }
}
