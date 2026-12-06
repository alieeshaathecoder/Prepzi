import bcrypt from "bcrypt"

import User from "../models/user.model.js"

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

export {
    register
}