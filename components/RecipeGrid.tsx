import { Recipe } from "@/types/recipe";
import Image from "next/image";

function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
   return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
         {recipes.map((recipe) => (
            <a
               key={recipe.id}
               href={`/recipe/${recipe.id}`}
               className="block border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
               <div>
                  <Image
                     src={recipe.image}
                     alt={recipe.name}
                     width={400}
                     height={300}
                     className="rounded-lg w-full h-56 object-cover mb-3"
                  />
                  <h3 className="text-lg font-semibold">{recipe.name}</h3>
                  <p className="text-sm text-gray-600">{recipe.cuisine}</p>
               </div>
            </a>
         ))}
      </div>
   );
}

export default RecipeGrid;
