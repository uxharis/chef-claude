import React from "react";

function IngredientsList(props) {
  const ingredientsListItems = props.ingredients.map((ingredient, index) => (
    <li key={index} className="ingredient-item">
      <span>{ingredient}</span>
      <button
        onClick={() => props.removeIngredient(index)}
        className="delete-btn"
        aria-label={`Remove ${ingredient}`}
      >
        x
      </button>
    </li>
  ));

  return (
    <section>
      <h2>Ingredients on hand:</h2>
      <ul className="ingredients-list" aria-live="polite">
        {ingredientsListItems}
      </ul>
    </section>
  );
}

export default IngredientsList;
