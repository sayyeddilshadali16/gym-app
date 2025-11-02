import SuperAdmin from "../models/SuperAdmin.js"
import Gym from "../models/Gym.js"
import GymAdmin from "../models/GymAdmin.js"
import { hashPassword, comparePassword, generateToken } from "../utils/auth.js"
import { HTTP_STATUS, USER_ROLES } from "../config/constants.js"
import { AppError } from "../middlewares/error.js"
import { validate, validationSchemas } from "../utils/validation.js"
import { successResponse, errorResponse } from "../utils/response.js"

export async function registerSuperAdmin(req, res, next) {
  try {
    const { valid, value, errors } = validate(validationSchemas.superAdminRegister, req.body)

    if (!valid) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Validation failed", HTTP_STATUS.BAD_REQUEST, errors))
    }

    const existingSuperAdmin = await SuperAdmin.findOne({ email: value.email })
    if (existingSuperAdmin) {
      throw new AppError("Email already registered", HTTP_STATUS.CONFLICT)
    }

    const passwordHash = await hashPassword(value.password)
    const superAdmin = new SuperAdmin({
      name: value.name,
      email: value.email,
      passwordHash,
    })

    await superAdmin.save()

    const token = generateToken({
      id: superAdmin._id,
      email: superAdmin.email,
      role: USER_ROLES.SUPER_ADMIN,
    })

    res
      .status(HTTP_STATUS.CREATED)
      .json(
        successResponse(
          { token, superAdmin: { id: superAdmin._id, email: superAdmin.email, name: superAdmin.name } },
          "Super Admin registered successfully",
          HTTP_STATUS.CREATED,
        ),
      )
  } catch (error) {
    next(error)
  }
}

export async function loginSuperAdmin(req, res, next) {
  try {
    const { valid, value, errors } = validate(validationSchemas.superAdminLogin, req.body)

    if (!valid) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Validation failed", HTTP_STATUS.BAD_REQUEST, errors))
    }

    const superAdmin = await SuperAdmin.findOne({ email: value.email })
    if (!superAdmin) {
      throw new AppError("Invalid credentials", HTTP_STATUS.UNAUTHORIZED)
    }

    const isPasswordValid = await comparePassword(value.password, superAdmin.passwordHash)
    if (!isPasswordValid) {
      throw new AppError("Invalid credentials", HTTP_STATUS.UNAUTHORIZED)
    }

    const token = generateToken({
      id: superAdmin._id,
      email: superAdmin.email,
      role: USER_ROLES.SUPER_ADMIN,
    })

    res.json(
      successResponse(
        { token, superAdmin: { id: superAdmin._id, email: superAdmin.email, name: superAdmin.name } },
        "Login successful",
      ),
    )
  } catch (error) {
    next(error)
  }
}

export async function createGym(req, res, next) {
  try {
    const { valid, value, errors } = validate(validationSchemas.gymCreate, req.body)

    if (!valid) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Validation failed", HTTP_STATUS.BAD_REQUEST, errors))
    }

    const gym = new Gym({
      name: value.name,
      address: value.address,
      contactInfo: value.contactInfo,
      superAdminId: req.user.id,
    })

    await gym.save()

    res.status(HTTP_STATUS.CREATED).json(successResponse(gym, "Gym created successfully", HTTP_STATUS.CREATED))
  } catch (error) {
    next(error)
  }
}

export async function listGyms(req, res, next) {
  try {
    const gyms = await Gym.find({ superAdminId: req.user.id })
    res.json(successResponse(gyms, "Gyms retrieved successfully"))
  } catch (error) {
    next(error)
  }
}

export async function createGymAdmin(req, res, next) {
  try {
    const { valid, value, errors } = validate(validationSchemas.gymAdminCreate, req.body)

    if (!valid) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Validation failed", HTTP_STATUS.BAD_REQUEST, errors))
    }

    const gym = await Gym.findOne({ _id: value.gymId, superAdminId: req.user.id })
    if (!gym) {
      throw new AppError("Gym not found", HTTP_STATUS.NOT_FOUND)
    }

    const existingGymAdmin = await GymAdmin.findOne({ email: value.email })
    if (existingGymAdmin) {
      throw new AppError("Email already registered", HTTP_STATUS.CONFLICT)
    }

    const passwordHash = await hashPassword(value.password)
    const gymAdmin = new GymAdmin({
      name: value.name,
      email: value.email,
      passwordHash,
      gymId: value.gymId,
    })

    await gymAdmin.save()

    res
      .status(HTTP_STATUS.CREATED)
      .json(
        successResponse(
          { gymAdmin: { id: gymAdmin._id, email: gymAdmin.email, name: gymAdmin.name, gymId: gymAdmin.gymId } },
          "Gym Admin created successfully",
          HTTP_STATUS.CREATED,
        ),
      )
  } catch (error) {
    next(error)
  }
}
