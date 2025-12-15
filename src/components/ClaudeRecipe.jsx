import React from "react";
import Markdown from "react-markdown";

function ClaudeRecipe(props) {
  return (
    <section className="suggested-recipe-container" aria-live="polite">
      {props.isLoading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Chef Claude is cooking up your recipe...</p>
        </div>
      ) : (
        <Markdown>{props.recipe}</Markdown>
      )}
    </section>
  );
}

export default ClaudeRecipe;
