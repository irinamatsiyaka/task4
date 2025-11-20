import { getRecipesById } from "@/services/api";
import Image from "next/image";
import Link from "next/link";
export default async function RecipePage({
   params,
}: {
   params: Promise<{ id: string }>;
}) {
   const { id } = await params;

   const recipe = await getRecipesById(id);

   return (
      <div>
         <Link
            href="/"
            className="
               absolute
               top-16
               left-50
               border border-gray-300
               px-8
               py-2 
               rounded-lg 
               shadow-sm 
               hover:shadow-md 
               transition
               text-sm
               z-10
               font-bold
                bg-gray-50
            "
         >
            Back
         </Link>
         <main className="max-w-7xl mx-auto py-14 px-6">
            <h1 className="text-4xl font-bold mb-6">{recipe.name}</h1>

            <Image
               src={recipe.image}
               alt={recipe.name}
               width={800}
               height={500}
               className="rounded-xl w-full h-80 object-cover mb-10"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center mb-12">
               <div className="p-4 border border-gray-300 rounded-lg ">
                  <p className="text-sm text-gray-500">Cuisine</p>
                  <p className="font-semibold">{recipe.cuisine}</p>
               </div>
               <div className="p-4 border border-gray-300 rounded-lg ">
                  <p className="text-sm text-gray-500">Prep Time</p>
                  <p className="font-semibold">{recipe.prepTimeMinutes} min</p>
               </div>
               <div className="p-4 border border-gray-300 rounded-lg">
                  <p className="text-sm text-gray-500">Cook Time</p>
                  <p className="font-semibold">{recipe.cookTimeMinutes} min</p>
               </div>
            </div>

            <section className="mb-12">
               <h2 className="text-2xl font-semibold mb-4">Ingredients</h2>
               <ul className="list-disc ml-6 space-y-2">
                  {recipe.ingredients.map((item: string, index: number) => (
                     <li key={index} className="text-gray-700">
                        {item}
                     </li>
                  ))}
               </ul>
            </section>

            <section>
               <h2 className="text-2xl font-semibold mb-4">Instructions</h2>
               <ol className="list-decimal ml-6 space-y-4">
                  {recipe.instructions.map((step: string, index: number) => (
                     <li key={index} className="text-gray-700 leading-relaxed">
                        {step}
                     </li>
                  ))}
               </ol>
            </section>
         </main>
      </div>
   );
}
