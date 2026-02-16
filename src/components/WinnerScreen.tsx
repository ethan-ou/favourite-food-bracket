import { useEffect, useState } from "react";
import type { FoodEntry, Round, GameAction } from "../types";

interface WinnerScreenProps {
  champion: FoodEntry;
  rounds: Round[];
  dispatch: React.Dispatch<GameAction>;
}

function Confetti() {
  const [particles] = useState(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      color: ["#f59e0b", "#ef4444", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899"][
        Math.floor(Math.random() * 6)
      ],
      size: 6 + Math.random() * 8,
    })),
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute -top-4 animate-confetti"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? "50%" : "0",
          }}
        />
      ))}
    </div>
  );
}

function BracketHistory({ rounds }: { rounds: Round[] }) {
  return (
    <div className="w-full max-w-4xl mx-auto mt-12 space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 text-center">Full Bracket</h2>
      {rounds.map((round) => (
        <div key={round.name}>
          <h3 className="text-lg font-semibold text-gray-600 mb-3 text-center">{round.name}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {round.matchups.map((matchup) => {
              const winner = matchup.winner!;
              const loser = winner.id === matchup.food1.id ? matchup.food2 : matchup.food1;
              return (
                <div
                  key={matchup.id}
                  className="flex items-center bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
                >
                  {/* Winner side */}
                  <div className="flex items-center gap-2 flex-1 p-2 bg-amber-50">
                    <img
                      src={winner.imageUrl}
                      alt={winner.name}
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                    <span className="text-sm font-semibold text-gray-900 truncate">{winner.name}</span>
                  </div>
                  {/* Divider */}
                  <span className="text-xs font-bold text-gray-300 px-2">vs</span>
                  {/* Loser side */}
                  <div className="flex items-center gap-2 flex-1 p-2 justify-end">
                    <span className="text-sm text-gray-400 truncate line-through">{loser.name}</span>
                    <img
                      src={loser.imageUrl}
                      alt={loser.name}
                      className="w-10 h-10 rounded-lg object-cover grayscale opacity-50 shrink-0"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function WinnerScreen({ champion, rounds, dispatch }: WinnerScreenProps) {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-12 relative">
      <Confetti />

      <div
        className={`text-center transition-all duration-700 ${
          showContent ? "opacity-100 scale-100" : "opacity-0 scale-75"
        }`}
      >
        <h1 className="text-5xl md:text-7xl font-black text-amber-500 mb-8">
          The Winner!
        </h1>

        <div className="bg-white rounded-3xl shadow-2xl border-4 border-amber-400 overflow-hidden max-w-md mx-auto mb-8">
          <img
            src={champion.imageUrl}
            alt={champion.name}
            className="w-full aspect-square object-cover"
          />
          <div className="p-6">
            <p className="text-3xl font-bold text-gray-900">{champion.name}</p>
          </div>
        </div>

        <button
          onClick={() => dispatch({ type: "RESET" })}
          className="px-8 py-3 bg-gray-800 text-white text-lg font-semibold rounded-xl
                     hover:bg-gray-900 active:scale-95 transition-all cursor-pointer"
        >
          Play Again
        </button>

        <BracketHistory rounds={rounds} />
      </div>
    </div>
  );
}
