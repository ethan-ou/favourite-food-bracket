import type { FoodEntry, GameAction } from "../types";
import ImageUploader from "./ImageUploader";
import FoodPreviewGrid from "./FoodPreviewGrid";

interface SetupScreenProps {
  foods: FoodEntry[];
  dispatch: React.Dispatch<GameAction>;
}

const MAX_FOODS = 16;

export default function SetupScreen({ foods, dispatch }: SetupScreenProps) {
  const canStart = foods.length === MAX_FOODS;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Food Bracket</h1>
        <p className="text-lg text-gray-600">
          Upload {MAX_FOODS} food photos to start the tournament
        </p>
      </div>

      <div className="flex justify-center mb-4">
        <span
          className={`text-lg font-semibold px-4 py-1 rounded-full ${
            canStart
              ? "bg-green-100 text-green-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {foods.length} / {MAX_FOODS} foods added
        </span>
      </div>

      <ImageUploader
        onFilesSelected={(files) => dispatch({ type: "ADD_FOODS", files })}
        disabled={canStart}
      />

      <FoodPreviewGrid
        foods={foods}
        onRemove={(id) => dispatch({ type: "REMOVE_FOOD", id })}
      />

      {canStart && (
        <div className="text-center mt-8">
          <button
            onClick={() => dispatch({ type: "START_TOURNAMENT" })}
            className="px-10 py-4 bg-amber-500 text-white text-xl font-bold rounded-2xl
                       hover:bg-amber-600 active:scale-95 transition-all shadow-lg
                       hover:shadow-xl cursor-pointer"
          >
            Start Tournament!
          </button>
        </div>
      )}
    </div>
  );
}
