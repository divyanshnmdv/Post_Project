require("node:dns/promises").setServers(["1.1.1.1","8.8.8.8"])
const mongoose = require("mongoose")

async function connectDB() {

    await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected to DB")
}  

module.exports = connectDB


