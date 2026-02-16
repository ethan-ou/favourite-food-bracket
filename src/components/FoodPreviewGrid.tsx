import type { FoodEntry } from "../types";

interface FoodPreviewGridProps {
  foods: FoodEntry[];
  onRemove: (id: string) => void;
}

export default function FoodPreviewGrid({ foods, onRemove }: FoodPreviewGridProps) {
  if (foods.length === 0) return null;

  return (
    <div className="grid grid-cols-4 gap-3 mt-6">
      {foods.map((food, index) => (
        <div
          key={food.id}
          className="relative group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden animate-in"
          style={{ animationDelay: `${index * 30}ms` }}
        >
          <img
            src={food.imageUrl}
            alt={food.name}
            className="w-full aspect-square object-cover"
          />
          <div className="p-2 text-center">
            <p className="text-sm font-medium text-gray-800 truncate">{food.name}</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove(food.id);
            }}
            className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full text-xs
                       flex items-center justify-center opacity-0 group-hover:opacity-100
                       transition-opacity hover:bg-red-600 cursor-pointer"
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
}
