import "dotenv/config"
import express from "express"

const app = express()

app.get("/health",(req,res) => {
    res.status(200).json({
        success: true,
        message: "Prepzi API is running"
    })
})

export default app