import Member from "../models/Member.js"
import Trainer from "../models/Trainer.js"
import Payment from "../models/Payment.js"
import MembershipPlan from "../models/MembershipPlan.js"
import { HTTP_STATUS } from "../config/constants.js"
import { AppError } from "../middlewares/error.js"
import { successResponse } from "../utils/response.js"

export async function getMember(req, res, next) {
  try {
    const { memberId } = req.params
    const { gymId } = req.query

    const member = await Member.findOne({ _id: memberId, gymId }).populate("membershipPlanId")
    if (!member) {
      throw new AppError("Member not found", HTTP_STATUS.NOT_FOUND)
    }

    res.json(successResponse(member, "Member retrieved successfully"))
  } catch (error) {
    next(error)
  }
}

export async function updateMember(req, res, next) {
  try {
    const { memberId } = req.params
    const { gymId, name, phone, profileImageUrl } = req.body

    const member = await Member.findOneAndUpdate(
      { _id: memberId, gymId },
      { name, phone, profileImageUrl },
      { new: true },
    )

    if (!member) {
      throw new AppError("Member not found", HTTP_STATUS.NOT_FOUND)
    }

    res.json(successResponse(member, "Member updated successfully"))
  } catch (error) {
    next(error)
  }
}

export async function deleteMember(req, res, next) {
  try {
    const { memberId } = req.params
    const { gymId } = req.query

    const member = await Member.findOneAndDelete({ _id: memberId, gymId })
    if (!member) {
      throw new AppError("Member not found", HTTP_STATUS.NOT_FOUND)
    }

    res.json(successResponse({ id: memberId }, "Member deleted successfully"))
  } catch (error) {
    next(error)
  }
}

export async function getMemberPayments(req, res, next) {
  try {
    const { memberId } = req.params
    const { gymId } = req.query

    const payments = await Payment.find({ memberId, gymId }).sort({ date: -1 })
    res.json(successResponse(payments, "Member payments retrieved successfully"))
  } catch (error) {
    next(error)
  }
}

export async function getTrainer(req, res, next) {
  try {
    const { trainerId } = req.params
    const { gymId } = req.query

    const trainer = await Trainer.findOne({ _id: trainerId, gymId })
    if (!trainer) {
      throw new AppError("Trainer not found", HTTP_STATUS.NOT_FOUND)
    }

    res.json(successResponse(trainer, "Trainer retrieved successfully"))
  } catch (error) {
    next(error)
  }
}

export async function listTrainers(req, res, next) {
  try {
    const { gymId } = req.query

    const trainers = await Trainer.find({ gymId })
    res.json(successResponse(trainers, "Trainers retrieved successfully"))
  } catch (error) {
    next(error)
  }
}

export async function updateTrainer(req, res, next) {
  try {
    const { trainerId } = req.params
    const { gymId, name, phone, specialization, profileImageUrl } = req.body

    const trainer = await Trainer.findOneAndUpdate(
      { _id: trainerId, gymId },
      { name, phone, specialization, profileImageUrl },
      { new: true },
    )

    if (!trainer) {
      throw new AppError("Trainer not found", HTTP_STATUS.NOT_FOUND)
    }

    res.json(successResponse(trainer, "Trainer updated successfully"))
  } catch (error) {
    next(error)
  }
}

export async function deleteTrainer(req, res, next) {
  try {
    const { trainerId } = req.params
    const { gymId } = req.query

    const trainer = await Trainer.findOneAndDelete({ _id: trainerId, gymId })
    if (!trainer) {
      throw new AppError("Trainer not found", HTTP_STATUS.NOT_FOUND)
    }

    res.json(successResponse({ id: trainerId }, "Trainer deleted successfully"))
  } catch (error) {
    next(error)
  }
}

export async function getGymMembershipPlans(req, res, next) {
  try {
    const { gymId } = req.query

    const plans = await MembershipPlan.find({ gymId })
    res.json(successResponse(plans, "Membership plans retrieved successfully"))
  } catch (error) {
    next(error)
  }
}

export async function updateMembershipPlan(req, res, next) {
  try {
    const { planId } = req.params
    const { gymId, name, durationMonths, price } = req.body

    const plan = await MembershipPlan.findOneAndUpdate(
      { _id: planId, gymId },
      { name, durationMonths, price },
      { new: true },
    )

    if (!plan) {
      throw new AppError("Membership plan not found", HTTP_STATUS.NOT_FOUND)
    }

    res.json(successResponse(plan, "Membership plan updated successfully"))
  } catch (error) {
    next(error)
  }
}

export async function deleteMembershipPlan(req, res, next) {
  try {
    const { planId } = req.params
    const { gymId } = req.query

    const plan = await MembershipPlan.findOneAndDelete({ _id: planId, gymId })
    if (!plan) {
      throw new AppError("Membership plan not found", HTTP_STATUS.NOT_FOUND)
    }

    res.json(successResponse({ id: planId }, "Membership plan deleted successfully"))
  } catch (error) {
    next(error)
  }
}
