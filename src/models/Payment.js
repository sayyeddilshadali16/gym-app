import mongoose from "mongoose"

const paymentSchema = new mongoose.Schema(
  {
    memberId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      positive: true,
    },
    method: {
      type: String,
      required: true,
      enum: ["credit_card", "debit_card", "upi", "bank_transfer", "cash"],
    },
    date: {
      type: Date,
      default: Date.now,
    },
    gymId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Gym",
      required: true,
    },
  },
  { timestamps: true },
)

export default mongoose.model("Payment", paymentSchema)
