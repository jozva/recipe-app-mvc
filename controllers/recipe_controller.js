const { recipe } = require("../models/recipe_schema")



const getAllRecipes = async (req, res) => {
    try {
        const get_recipe = await recipe.find({})
        res.json(get_recipe)
    } catch (error) {
        console.log(error)
    }
}



const createRecipe = async (req, res) => {
    try {
        const post_recipe = new recipe({
            title: req.body.title,
            price: req.body.price

        })
        await post_recipe.save()
        res.json({ message: "post work good" }, (post_recipe))
    } catch (error) {
        console.log(error)
    }
}



const getRecipeById = async (req, res) => {
    try {
        const get_recipe_id = await recipe.findById(req.params.id)
        if (get_recipe_id == null) {
            return res.status(404).json({ message: "recipe not available" })
        } else {
            res.json(get_recipe_id)
        }

    } catch (error) {
        console.log(error)
    }
}



const updateRecipe = async (req, res) => {
    try {
        const update_recipe = await recipe.findOneAndUpdate({ _id: req.params.id }, {
            title: req.body.title,
            price: req.body.price
        }, 
        { 
            new: true 
        })
        await update_recipe.save()
        res.json(update_recipe)
    }
    catch (error) {
        console.log(error)
    }
}



const deleteRecipe = async (req, res) => {
    try {
        const id = req.params.id
        if(!id){
             return res.status(400).json({ error: "Recipe ID is required" });
        }
        const delete_recipe = await recipe.findOneAndDelete({_id:id})
        if(!delete_recipe){
            return res.status(404).json({ error: "Recipe not found" });
        }
        res.json({ message: "recipe deleted" })
    } catch (error) {
        console.log(error)
    }
}



module.exports = { getAllRecipes, createRecipe, getRecipeById, updateRecipe, deleteRecipe }