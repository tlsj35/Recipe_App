import { useEffect, useState } from "react";
import api from "../services/api";

export default function RecipeEditor({
  selectedRecipe,
  refreshRecipes
}) {
  const [recipe, setRecipe] = useState({
    title: "",
    ingredients: "",
    instructions: "",
    tags: "",
    image_url: ""
  });

  useEffect(() => {
    if (selectedRecipe) {
      setRecipe(selectedRecipe);
    }
  }, [selectedRecipe]);

  useEffect(() => {
    if (!recipe.id) return;

    const timeout = setTimeout(() => {
      autoSave();
    }, 1000);

    return () => clearTimeout(timeout);
  }, [recipe]);

  const autoSave = async () => {
    try {
      await api.put(`/recipes/${recipe.id}`, recipe);
    } catch (err) {
      console.error(err);
    }
  };

  const createRecipe = async () => {
    try {
      await api.post("/recipes", recipe);

      refreshRecipes();

      setRecipe({
        title: "",
        ingredients: "",
        instructions: "",
        tags: "",
        image_url: ""
      });
    } catch (err) {
      console.error(err);
    }
  };

  const deleteRecipe = async () => {
    if (!recipe.id) return;

    try {
      await api.delete(`/recipes/${recipe.id}`);

      refreshRecipes();

      setRecipe({
        title: "",
        ingredients: "",
        instructions: "",
        tags: "",
        image_url: ""
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <input
        className="border p-2 rounded"
        placeholder="Title"
        value={recipe.title}
        onChange={(e) =>
          setRecipe({ ...recipe, title: e.target.value })
        }
      />

      <textarea
        className="border p-2 rounded h-32"
        placeholder="Ingredients"
        value={recipe.ingredients}
        onChange={(e) =>
          setRecipe({
            ...recipe,
            ingredients: e.target.value
          })
        }
      />

      <textarea
        className="border p-2 rounded h-48"
        placeholder="Instructions"
        value={recipe.instructions}
        onChange={(e) =>
          setRecipe({
            ...recipe,
            instructions: e.target.value
          })
        }
      />

      <input
        className="border p-2 rounded"
        placeholder="Tags"
        value={recipe.tags}
        onChange={(e) =>
          setRecipe({ ...recipe, tags: e.target.value })
        }
      />

      <input
        className="border p-2 rounded"
        placeholder="Image URL"
        value={recipe.image_url}
        onChange={(e) =>
          setRecipe({
            ...recipe,
            image_url: e.target.value
          })
        }
      />

      <div className="flex gap-3">
        <button
          onClick={createRecipe}
          className="bg-black text-white px-4 py-2 rounded"
        >
          New Recipe
        </button>

        <button
          onClick={deleteRecipe}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}