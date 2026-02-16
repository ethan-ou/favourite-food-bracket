import { useState, useEffect } from "react";
import type { Matchup, GameAction } from "../types";
import FoodCard from "./FoodCard";
import BracketProgress from "./BracketProgress";

interface MatchupScreenProps {
  matchup: Matchup;
  roundName: string;
  matchNumber: number;
  totalMatches: number;
  dispatch: React.Dispatch<GameAction>;
}

export default function MatchupScreen({
  matchup,
  roundName,
  matchNumber,
  totalMatches,
  dispatch,
}: MatchupScreenProps) {
  const [selectedWinner, setSelectedWinner] = useState<string | null>(null);

  useEffect(() => {
    setSelectedWinner(null);
  }, [matchup.id]);

  const handlePick = (winnerId: string) => {
    if (selectedWinner) return;
    setSelectedWinner(winnerId);
    setTimeout(() => {
      dispatch({ type: "PICK_WINNER", winnerId });
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <BracketProgress
        roundName={roundName}
        matchNumber={matchNumber}
        totalMatches={totalMatches}
      />

      <p className="text-center text-gray-500 text-lg mb-6">Tap the winner!</p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
        <FoodCard
          food={matchup.food1}
          onClick={() => handlePick(matchup.food1.id)}
          isWinner={selectedWinner === matchup.food1.id}
        />

        <div className="text-4xl font-black text-gray-300 shrink-0">VS</div>

        <FoodCard
          food={matchup.food2}
          onClick={() => handlePick(matchup.food2.id)}
          isWinner={selectedWinner === matchup.food2.id}
        />
      </div>
    </div>
  );
}
