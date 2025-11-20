"use client";

import Link from "next/link";
import HeartIcon from "./icons/HeartIcon";

export default function Header({ isLogged }: { isLogged: boolean }) {
   return (
      <header className="w-full bg-yellow-50 border-b border-gray-200 py-6 px-6 flex justify-between items-center">
         <Link href="/" className="text-xl font-semibold">
            RecipeBook
         </Link>

         <div className="flex items-center gap-6">
            {!isLogged ? (
               <>
                  <Link href="/login" className="text-sm hover:opacity-70">
                     Login
                  </Link>
                  <Link href="/register" className="text-sm hover:opacity-70">
                     Register
                  </Link>
               </>
            ) : (
               <>
                  <Link href="/favorites" className="text-xl hover:opacity-70">
                     <HeartIcon />
                  </Link>
                  <button className="text-sm hover:opacity-70">Logout</button>
               </>
            )}
         </div>
      </header>
   );
}
