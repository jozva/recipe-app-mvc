const mongoose = require("mongoose")
const rec_schema = new mongoose.Schema({
    title:{
        type:String,
        required : true
    },
    price: {
        type: Number,
        required: true
    }
},{
    versionKey:false
})
const recipe = mongoose.model("recipe",rec_schema)
module.exports = { recipe }