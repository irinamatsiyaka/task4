export interface Recipe {
   id: number;
   name: string;
   image: string;
   cuisine: string;
   ingredients: string[];
   instructions: string[];
   rating: number;
   prepTimeMinutes: number;
   cookTimeMinutes: number;
   servings: number;
}
