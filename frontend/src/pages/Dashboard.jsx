import { useEffect, useState } from "react";
import api from "../services/api";
import RecipeEditor from "../components/RecipeEditor";

export default function Dashboard() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [selectedTag, setSelectedTag] = useState("");

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const res = await api.get("/recipes");
      setRecipes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const tags = [
    ...new Set(
      recipes.flatMap((r) =>
        r.tags ? r.tags.split(",") : []
      )
    )
  ];

  const filteredRecipes = selectedTag
    ? recipes.filter((r) =>
        r.tags?.includes(selectedTag)
      )
    : recipes;

  return (
    <div className="flex h-screen">
      <div className="w-64 border-r p-4 overflow-y-auto">
        <h2 className="font-bold mb-4">Tags</h2>

        <button
          className="block mb-2"
          onClick={() => setSelectedTag("")}
        >
          All
        </button>

        {tags.map((tag) => (
          <button
            key={tag}
            className="block mb-2"
            onClick={() => setSelectedTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="w-80 border-r p-4 overflow-y-auto">
        <h2 className="font-bold mb-4">Recipes</h2>

        {filteredRecipes.map((recipe) => (
          <div
            key={recipe.id}
            onClick={() => setSelectedRecipe(recipe)}
            className="border p-3 rounded mb-3 cursor-pointer hover:bg-gray-100"
          >
            <h3 className="font-semibold">
              {recipe.title}
            </h3>

            <p className="text-sm text-gray-500">
              {recipe.tags}
            </p>
          </div>
        ))}
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        <RecipeEditor
          selectedRecipe={selectedRecipe}
          refreshRecipes={fetchRecipes}
        />
      </div>
    </div>
  );
}