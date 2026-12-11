import "dotenv/config"
import cors from "cors"
import express from "express"
import cookieParser from "cookie-parser"

import userRoutes from "./routes/user.route.js"
import errorHandler from "./middlewares/errorHandler.js"

const app = express()

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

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