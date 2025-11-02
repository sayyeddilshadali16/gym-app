# Gym White-Label Backend Platform

A comprehensive multi-tenant backend platform for gym management built with Express.js and MongoDB.

## Features

- Multi-tenancy support with Super Admin and Gym Admin roles
- JWT-based authentication and role-based authorization
- Comprehensive member and trainer management
- Membership plan management and payment tracking
- Product inventory management
- Profile image upload functionality
- RESTful API architecture
- Production-ready error handling and validation
- Deployed-ready for Vercel serverless

## Tech Stack

- Node.js with Express.js
- MongoDB + Mongoose
- JWT for authentication
- Multer for file uploads
- Joi for validation
- bcrypt for password hashing

## Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Create `.env` file based on `.env.example`
4. Configure MongoDB URI
5. Generate JWT secret

## Configuration

Create a `.env` file with the following variables:

\`\`\`env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/gym-db
JWT_SECRET=your_super_secret_key_here_change_in_production
JWT_EXPIRY=7d
PORT=3001
NODE_ENV=development
MAX_FILE_SIZE=5242880
UPLOAD_DIR=uploads
\`\`\`

## Running the Application

### Development Mode
\`\`\`bash
npm run dev
\`\`\`

### Production Mode
\`\`\`bash
npm start
\`\`\`

## API Endpoints

### Super Admin Routes (`/api/v1/superadmin`)

- `POST /register` - Register a super admin
- `POST /login` - Login as super admin
- `POST /gyms` - Create a gym (protected)
- `GET /gyms` - List gyms (protected)
- `POST /gym-admins` - Create gym admin (protected)

### Gym Admin Routes (`/api/v1/gymadmins`)

- `POST /login` - Login as gym admin
- `GET /:gymId/members` - List members (protected)
- `POST /:gymId/members` - Create member (protected)
- `POST /:gymId/trainers` - Create trainer (protected)
- `POST /:gymId/membership-plans` - Create membership plan (protected)
- `POST /:gymId/payments` - Record payment (protected)
- `POST /:gymId/products` - Create product (protected)

### Member Routes (`/api/v1/members`)

- `GET /:memberId` - Get member details (protected)
- `PUT /:memberId` - Update member (protected)
- `DELETE /:memberId` - Delete member (protected)
- `GET /:memberId/payments` - Get member payment history (protected)

### Trainer Routes (`/api/v1/trainers`)

- `GET /` - List all trainers (protected)
- `GET /:trainerId` - Get trainer details (protected)
- `PUT /:trainerId` - Update trainer (protected)
- `DELETE /:trainerId` - Delete trainer (protected)

### Membership Plan Routes (`/api/v1/membership-plans`)

- `GET /` - List membership plans (protected)
- `PUT /:planId` - Update plan (protected)
- `DELETE /:planId` - Delete plan (protected)

### Upload Routes (`/api/v1/upload`)

- `POST /profile` - Upload profile image (protected)
- `DELETE /:filename` - Delete profile image (protected)

## Authentication

All protected endpoints require a JWT token in the Authorization header:

\`\`\`
Authorization: Bearer <token>
\`\`\`

## Error Handling

The API returns consistent error responses:

\`\`\`json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
\`\`\`

## Deployment to Vercel

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel project settings:
   - MONGO_URI
   - JWT_SECRET
   - JWT_EXPIRY
3. Deploy with `vercel deploy`

The application is configured to run as a serverless function on Vercel.

## Data Models

### SuperAdmin
\`\`\`
{
  name: String,
  email: String (unique),
  passwordHash: String,
  createdAt: Date
}
\`\`\`

### Gym
\`\`\`
{
  name: String,
  address: String,
  contactInfo: String,
  superAdminId: ObjectId (ref: SuperAdmin),
  createdAt: Date
}
\`\`\`

### GymAdmin
\`\`\`
{
  name: String,
  email: String (unique),
  passwordHash: String,
  gymId: ObjectId (ref: Gym),
  createdAt: Date
}
\`\`\`

### Member
\`\`\`
{
  name: String,
  email: String,
  phone: String,
  gymId: ObjectId (ref: Gym),
  membershipPlanId: ObjectId (ref: MembershipPlan),
  profileImageUrl: String,
  joinDate: Date
}
\`\`\`

### Trainer
\`\`\`
{
  name: String,
  email: String,
  phone: String,
  specialization: String,
  gymId: ObjectId (ref: Gym),
  profileImageUrl: String,
  createdAt: Date
}
\`\`\`

### MembershipPlan
\`\`\`
{
  name: String,
  durationMonths: Number,
  price: Number,
  gymId: ObjectId (ref: Gym)
}
\`\`\`

### Payment
\`\`\`
{
  memberId: ObjectId (ref: Member),
  amount: Number,
  method: String (enum),
  date: Date,
  gymId: ObjectId (ref: Gym)
}
\`\`\`

### Product
\`\`\`
{
  name: String,
  price: Number,
  stock: Number,
  gymId: ObjectId (ref: Gym)
}
\`\`\`

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Role-based authorization
- Input validation with Joi
- Environment variable protection
- File upload validation
- CORS-ready middleware structure

## License

ISC
