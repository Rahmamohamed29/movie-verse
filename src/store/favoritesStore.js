
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFavoritesStore = create(
  persist(
    (set) => ({
      favorites: [],

      toggleFavorite: (movie) =>
        set((state) => {
          const alreadyFavorite = state.favorites.some(
            (favorite) => favorite.id === movie.id
          );

          return {
            favorites: alreadyFavorite
              ? state.favorites.filter(
                  (favorite) => favorite.id !== movie.id
                )
              : [...state.favorites, movie],
          };
        }),
    }),
    {
      name: "MovieVerse-favorites",
    }
  )
);
