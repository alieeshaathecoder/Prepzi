import mongoos from "mongoose"

async function connectMongoDB(URI) {
    await mongoos.connect(URI)
    console.log("Database connected successfully")
}

export default connectMongoDB