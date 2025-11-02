import express from "express"
import "dotenv/config"
import dotenv from "dotenv";
import path from "path";
import { connectDB } from "./config/database.js"
import { errorHandler } from "./middlewares/error.js"
import superAdminRoutes from "./routes/superAdmin.js"
import gymAdminRoutes from "./routes/gymAdmin.js"
import membersRoutes from "./routes/members.js"
import trainersRoutes from "./routes/trainers.js"
import membershipPlansRoutes from "./routes/membershipPlans.js"
import uploadRoutes from "./routes/upload.js"

// load .env from project root explicitly
dotenv.config({ path: path.resolve(process.cwd(), "../.env") });


console.log("MONGO_URI:", process.env.MONGO_URI);
console.log("JWT_SECRET:", process.env.JWT_SECRET);


const app = express()

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/uploads", express.static("uploads"))

// Connect Database
connectDB()

// Routes
app.use("/api/v1/superadmin", superAdminRoutes)
app.use("/api/v1/gymadmins", gymAdminRoutes)
app.use("/api/v1/members", membersRoutes)
app.use("/api/v1/trainers", trainersRoutes)
app.use("/api/v1/membership-plans", membershipPlansRoutes)
app.use("/api/v1/upload", uploadRoutes)

// Health check
app.get("/api/v1/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() })
})

// Error handling
app.use(errorHandler)

const PORT = process.env.PORT || 3001
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

export default app
