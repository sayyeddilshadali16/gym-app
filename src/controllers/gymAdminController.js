import GymAdmin from "../models/GymAdmin.js"
import Member from "../models/Member.js"
import Trainer from "../models/Trainer.js"
import MembershipPlan from "../models/MembershipPlan.js"
import Payment from "../models/Payment.js"
import Product from "../models/Product.js"
import Gym from "../models/Gym.js"
import { comparePassword, generateToken } from "../utils/auth.js"
import { HTTP_STATUS, USER_ROLES } from "../config/constants.js"
import { AppError } from "../middlewares/error.js"
import { validate, validationSchemas } from "../utils/validation.js"
import { successResponse, errorResponse } from "../utils/response.js"

export async function loginGymAdmin(req, res, next) {
  try {
    const { valid, value, errors } = validate(validationSchemas.superAdminLogin, req.body)

    if (!valid) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Validation failed", HTTP_STATUS.BAD_REQUEST, errors))
    }

    const gymAdmin = await GymAdmin.findOne({ email: value.email })
    if (!gymAdmin) {
      throw new AppError("Invalid credentials", HTTP_STATUS.UNAUTHORIZED)
    }

    const isPasswordValid = await comparePassword(value.password, gymAdmin.passwordHash)
    if (!isPasswordValid) {
      throw new AppError("Invalid credentials", HTTP_STATUS.UNAUTHORIZED)
    }

    const token = generateToken({
      id: gymAdmin._id,
      email: gymAdmin.email,
      gymId: gymAdmin.gymId,
      role: USER_ROLES.GYM_ADMIN,
    })

    res.json(
      successResponse(
        { token, gymAdmin: { id: gymAdmin._id, email: gymAdmin.email, name: gymAdmin.name, gymId: gymAdmin.gymId } },
        "Login successful",
      ),
    )
  } catch (error) {
    next(error)
  }
}

export async function listMembers(req, res, next) {
  try {
    const { gymId } = req.params

    // Verify gym access
    const gym = await Gym.findOne({ _id: gymId })
    if (!gym) {
      throw new AppError("Gym not found", HTTP_STATUS.NOT_FOUND)
    }

    const members = await Member.find({ gymId }).populate("membershipPlanId")
    res.json(successResponse(members, "Members retrieved successfully"))
  } catch (error) {
    next(error)
  }
}

export async function createMember(req, res, next) {
  try {
    const { gymId } = req.params
    const { valid, value, errors } = validate(validationSchemas.memberCreate, req.body)

    if (!valid) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Validation failed", HTTP_STATUS.BAD_REQUEST, errors))
    }

    // Verify gym exists
    const gym = await Gym.findById(gymId)
    if (!gym) {
      throw new AppError("Gym not found", HTTP_STATUS.NOT_FOUND)
    }

    // Verify membership plan exists
    const membershipPlan = await MembershipPlan.findOne({ _id: value.membershipPlanId, gymId })
    if (!membershipPlan) {
      throw new AppError("Membership plan not found", HTTP_STATUS.NOT_FOUND)
    }

    const member = new Member({
      name: value.name,
      email: value.email,
      phone: value.phone,
      gymId,
      membershipPlanId: value.membershipPlanId,
    })

    await member.save()

    res.status(HTTP_STATUS.CREATED).json(successResponse(member, "Member created successfully", HTTP_STATUS.CREATED))
  } catch (error) {
    next(error)
  }
}

export async function createTrainer(req, res, next) {
  try {
    const { gymId } = req.params
    const { valid, value, errors } = validate(validationSchemas.trainerCreate, req.body)

    if (!valid) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Validation failed", HTTP_STATUS.BAD_REQUEST, errors))
    }

    // Verify gym exists
    const gym = await Gym.findById(gymId)
    if (!gym) {
      throw new AppError("Gym not found", HTTP_STATUS.NOT_FOUND)
    }

    const trainer = new Trainer({
      name: value.name,
      email: value.email,
      phone: value.phone,
      specialization: value.specialization,
      gymId,
    })

    await trainer.save()

    res.status(HTTP_STATUS.CREATED).json(successResponse(trainer, "Trainer created successfully", HTTP_STATUS.CREATED))
  } catch (error) {
    next(error)
  }
}

export async function createMembershipPlan(req, res, next) {
  try {
    const { gymId } = req.params
    const { valid, value, errors } = validate(validationSchemas.membershipPlanCreate, req.body)

    if (!valid) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Validation failed", HTTP_STATUS.BAD_REQUEST, errors))
    }

    // Verify gym exists
    const gym = await Gym.findById(gymId)
    if (!gym) {
      throw new AppError("Gym not found", HTTP_STATUS.NOT_FOUND)
    }

    const membershipPlan = new MembershipPlan({
      name: value.name,
      durationMonths: value.durationMonths,
      price: value.price,
      gymId,
    })

    await membershipPlan.save()

    res
      .status(HTTP_STATUS.CREATED)
      .json(successResponse(membershipPlan, "Membership plan created successfully", HTTP_STATUS.CREATED))
  } catch (error) {
    next(error)
  }
}

export async function recordPayment(req, res, next) {
  try {
    const { gymId } = req.params
    const { valid, value, errors } = validate(validationSchemas.paymentCreate, req.body)

    if (!valid) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse("Validation failed", HTTP_STATUS.BAD_REQUEST, errors))
    }

    // Verify member exists in this gym
    const member = await Member.findOne({ _id: value.memberId, gymId })
    if (!member) {
      throw new AppError("Member not found in this gym", HTTP_STATUS.NOT_FOUND)
    }

    const payment = new Payment({
      memberId: value.memberId,
      amount: value.amount,
      method: value.method,
      gymId,
    })

    await payment.save()

    res.status(HTTP_STATUS.CREATED).json(successResponse(payment, "Payment recorded successfully", HTTP_STATUS.CREATED))
  } catch (error) {
    next(error)
  }
}

export async function createProduct(req, res, next) {
  try {
    const { gymId } = req.params
    const { name, price, stock } = req.body

    if (!name || !price || stock === undefined) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json(errorResponse("Missing required fields", HTTP_STATUS.BAD_REQUEST))
    }

    // Verify gym exists
    const gym = await Gym.findById(gymId)
    if (!gym) {
      throw new AppError("Gym not found", HTTP_STATUS.NOT_FOUND)
    }

    const product = new Product({
      name,
      price,
      stock,
      gymId,
    })

    await product.save()

    res.status(HTTP_STATUS.CREATED).json(successResponse(product, "Product created successfully", HTTP_STATUS.CREATED))
  } catch (error) {
    next(error)
  }
}
