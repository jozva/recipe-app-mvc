const mongoose = require("mongoose")
const dotenv = require("dotenv").config()

const connectDB = async() =>{
    try {
        mongoose.connect(process.env.DB)
    } catch (error) {
        console.log(error)
    }
}
module.exports=connectDB;