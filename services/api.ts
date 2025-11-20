export async function getRecipes() {
   const res = await fetch("https://dummyjson.com/recipes");
   return res.json();
}

export async function getRecipesById(id: number | string) {
   const res = await fetch(`https://dummyjson.com/recipes/${id}`);
   return res.json();
}
