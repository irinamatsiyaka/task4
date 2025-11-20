import Image from "next/image";
import { Recipe } from "@/types/recipe";

function RecipeGridCard({ recipe }: { recipe: Recipe }) {
   return (
      <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
         <Image
            src={recipe.image}
            alt={recipe.image}
            className="rounded-md w-full h-40 object-cover mb-3"
         />
         <h3 className="text-lg font-semibold mb-1">{recipe.name}</h3>
         <p className="text-sm opacity-70">{recipe.cuisine}</p>
      </div>
   );
}

export default RecipeGridCard;
