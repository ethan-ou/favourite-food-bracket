import type { FoodEntry } from "../types";

interface FoodCardProps {
  food: FoodEntry;
  onClick: () => void;
  isWinner?: boolean;
}

export default function FoodCard({ food, onClick, isWinner }: FoodCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        group flex flex-col items-center bg-white rounded-2xl shadow-md border-3
        overflow-hidden transition-all duration-300 cursor-pointer w-full max-w-sm
        ${isWinner
          ? "border-amber-400 scale-105 shadow-amber-200 shadow-xl"
          : "border-transparent hover:border-amber-300 hover:shadow-lg hover:scale-[1.03] active:scale-95"
        }
      `}
    >
      <div className="w-full aspect-square overflow-hidden">
        <img
          src={food.imageUrl}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 w-full text-center">
        <p className="text-xl font-bold text-gray-800">{food.name}</p>
      </div>
    </button>
  );
}
