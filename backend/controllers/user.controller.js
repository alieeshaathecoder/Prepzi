import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

import User from "../models/user.model.js"

// Register
async function register(req,res,next) {
    try {
        const {
            fullName,
            email,
            password
        } = req.body

        if(
            !fullName ||
            !email ||
            !password
        ){
            const error = new Error("All fields are required")
            error.statusCode = 400
            throw error
        }

        const existingUser = await User.findOne({email})
        if(existingUser){
            const error = new Error("Email is already registered")
            error.statusCode = 409
            throw error
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const user = await User.create({
            fullName,
            email,
            password: hashedPassword
        })

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        })
    } catch (error) {
        next(error)
    }
}

// Login
async function login(req,res,next) {
    try {
        const {
            email,
            password
        } = req.body

        if(!email || !password){
            const error = new Error("All fields are required")
            error.statusCode = 400
            throw error
        }

        const user = await User.findOne({email})
        if(!user){
            const error = new Error("Invalid Email or Password")
            error.statusCode = 401
            throw error
        }

        // Password matching
        const isMatched = await bcrypt.compare(password,user.password)
        if(!isMatched){
            const error = new Error("Invalid Email or Password")
            error.statusCode = 401
            throw error
        }

        const token = jwt.sign({
            id: user._id,
            email: user.email
            },process.env.JWT_SECRET,
            {expiresIn: "1d"}
        )

        res.cookie("token",token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            success: true,
            message: "Login successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        })
    } catch (error) {
        next(error)
    }
}

// Logout
function logout(req,res,next){
    try {
        res.clearCookie("token",{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        })

        return res.status(200).json({
            success: true,
            message: "Logout successfully"
        })
    } catch (error) {
        next(error)
    }
}

// Profile
async function profile(req,res,next) {
    try {
        const user = await User
        .findById(req.user.id)
        .select("-password")

        if(!user){
            const error = new Error("User not found")
            error.statusCode = 404
            throw error
        }

        return res.status(200).json({
            user
        })
    } catch (error) {
        next(error)
    }
}

export {
    register,
    login,
    logout,
    profile
}