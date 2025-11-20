import Header from "@/components/Header";
import NavigationIcon from "@/components/icons/NavigationIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import RecipeGrid from "@/components/RecipeGrid";
import { getRecipes } from "@/services/api";

export default async function Home() {
   const data = await getRecipes();

   return (
      <>
         <Header isLogged={false} />

         <main className="max-w-8xl mx-auto py-16 px-20 text-center">
            <h1 className="text-5xl font-bold mb-10">Bon Appetit!</h1>

            <div className="flex justify-center gap-3 mb-14">
               <button className="border border-gray-300 px-3 rounded-md">
                  <NavigationIcon />
               </button>

               <input
                  type="text"
                  placeholder="Recipe name or ingredient…"
                  className="border border-gray-300 rounded-md px-4 py-2 w-80"
               />

               <button className="border border-gray-300 px-3 rounded-md">
                  <SearchIcon />
               </button>
            </div>

            <RecipeGrid recipes={data.recipes} />
         </main>
      </>
   );
}
