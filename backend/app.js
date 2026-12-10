import "dotenv/config"
import express from "express"
import cookieParser from "cookie-parser"

import userRoutes from "./routes/user.route.js"
import errorHandler from "./middlewares/errorHandler.js"

const app = express()

// Middlewares
app.use(express.json())
app.use(cookieParser())

// Health cehck route
app.get("/health",(req,res) => {
    res.status(200).json({
        success: true,
        message: "Prepzi API is running"
    })
})

// Routes
app.use("/api/v1/user",userRoutes)

// Global error handler
app.use(errorHandler)

export default app