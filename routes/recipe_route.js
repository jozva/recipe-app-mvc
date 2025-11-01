const express = require("express")
const router = express.Router()
const controller = require("../controllers/recipe_controller")


router.get("/",controller.getAllRecipes)

router.post("/",controller.createRecipe)

router.get("/:id",controller.getRecipeById)

router.put("/:id",controller.updateRecipe)

router.delete("/:id",controller.deleteRecipe)

module.exports=router;