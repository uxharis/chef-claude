import React from "react";
import IngredientsList from "./IngredientsList";
import ClaudeRecipe from "./ClaudeRecipe";
import { getRecipeFromMistral } from "../ai.js";

function MainArea() {
  const [ingredients, setIngredients] = React.useState([]);
  const [recipe, setRecipe] = React.useState("");
  const [inputError, setInputError] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  async function getRecipe() {
    setIsLoading(true);
    try {
      const recipeMarkdown = await getRecipeFromMistral(ingredients);
      setRecipe(recipeMarkdown);
    } catch (error) {
      console.error("Error getting recipe:", error);
      setRecipe(
        "Sorry, Chef Claude couldn't prepare a recipe right now. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");

    // Empty entry validation
    if (!newIngredient) {
      setInputError("Please enter a valid ingredient");
      return;
    }

    // Clear any previous error
    setInputError("");

    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);

    // Clear the input field
    formData.set("ingredient", "");
  }

  function removeIngredient(index) {
    setIngredients((prevIngredients) =>
      prevIngredients.filter((_, i) => i !== index)
    );
  }

  const hasEnoughIngredients = ingredients.length > 3;

  return (
    <main className="main">
      <div className="ingredientForm">
        <form action={addIngredient} className="add-ingredient-form">
          <input
            type="text"
            placeholder="e.g. oregano"
            aria-label="Add ingredient"
            name="ingredient"
          />
          <button>Add ingredient</button>
        </form>

        {ingredients.length > 0 && (
          <IngredientsList
            ingredients={ingredients}
            getRecipe={getRecipe}
            removeIngredient={removeIngredient}
          />
        )}

        <div className="get-recipe-container">
          <div>
            <h3>Ready for a recipe?</h3>
            <p>
              {hasEnoughIngredients
                ? "Generate a recipe from your list of ingredients."
                : `Add at least 3 more ingredients for better recipe suggestions. Currently you have ${
                    ingredients.length
                  } ingredient${ingredients.length !== 1 ? "s" : ""}.`}
            </p>
          </div>
          <button
            onClick={getRecipe}
            disabled={!hasEnoughIngredients}
            className={!hasEnoughIngredients ? "disabled-btn" : ""}
          >
            Get a recipe
          </button>
        </div>
      </div>

      <div className="recipe">
        <h2>Chef Claude Recommends:</h2>
        {recipe || isLoading ? (
          <ClaudeRecipe recipe={recipe} isLoading={isLoading} />
        ) : (
          <p>Click "Get a recipe" to see Chef Claude's recommendation!</p>
        )}
      </div>
    </main>
  );
}

export default MainArea;
