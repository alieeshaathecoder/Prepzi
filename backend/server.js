// import dns from "node:dns"

// dns.setServers(["8.8.8.8", "8.8.4.4"])

import app from "./app.js"
import connectMongoDB from "./db/connection.js"

const PORT = process.env.PORT || 8000

connectMongoDB(process.env.DB_URI)
    .then(() => {
        app.listen(PORT,()=> {
            console.log(`Server started at ${PORT}`)
        })
    }).catch((error) => {
        console.error("Database connection error",error)
        process.exit(1)
    })