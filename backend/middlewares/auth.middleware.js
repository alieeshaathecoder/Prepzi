import jwt from "jsonwebtoken"

function authMiddleware(req,res,next) {
    try {
        const token = req.cookies.token

        if(!token){
            const error = new Error("Please login first")
            error.statusCode = 401
            throw error
        }

        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.user = decoded
        next()

    } catch (error) {
        if(
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError"
            
        ){
            error.message = "Invalid or Expired token"
            error.statusCode = 401
        }
        next(error)
    }
}

export default authMiddleware