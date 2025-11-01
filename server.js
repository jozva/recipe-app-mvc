const express = require("express")
const app = express()
const recipeRoute = require( "./routes/recipe_route")
const connectDB = require("./controllers/config")



app.use(express.json())

connectDB()

app.use("/recipe", recipeRoute)



app.listen(8000)