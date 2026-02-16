import type { Round, GameAction } from "../types";

interface RoundResultsScreenProps {
  round: Round;
  nextRoundName: string;
  dispatch: React.Dispatch<GameAction>;
}

export default function RoundResultsScreen({ round, nextRoundName, dispatch }: RoundResultsScreenProps) {
  const winners = round.matchups.map((m) => m.winner!);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-1">{round.name} Results</h2>
        <p className="text-gray-500">These foods advance to the {nextRoundName}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {winners.map((food, index) => (
          <div
            key={food.id}
            className="bg-white rounded-xl shadow-sm border border-amber-200 overflow-hidden animate-in"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <img
              src={food.imageUrl}
              alt={food.name}
              className="w-full aspect-square object-cover"
            />
            <div className="p-2 text-center">
              <p className="text-sm font-semibold text-gray-800 truncate">{food.name}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mb-6">
        <h3 className="text-lg text-gray-500 mb-2">Eliminated</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {round.matchups.map((m) => {
            const loser = m.winner!.id === m.food1.id ? m.food2 : m.food1;
            return (
              <div
                key={loser.id}
                className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1"
              >
                <img
                  src={loser.imageUrl}
                  alt={loser.name}
                  className="w-6 h-6 rounded-full object-cover grayscale"
                />
                <span className="text-sm text-gray-400 line-through">{loser.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="text-center mt-10">
        <button
          onClick={() => dispatch({ type: "CONTINUE_TO_NEXT_ROUND" })}
          className="px-10 py-4 bg-amber-500 text-white text-xl font-bold rounded-2xl
                     hover:bg-amber-600 active:scale-95 transition-all shadow-lg
                     hover:shadow-xl cursor-pointer"
        >
          Continue to {nextRoundName}
        </button>
      </div>
    </div>
  );
}
