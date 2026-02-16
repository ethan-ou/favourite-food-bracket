import { useReducer } from "react";
import type { GameState, GameAction, FoodEntry } from "./types";
import { filenameToDisplayName, deduplicateName } from "./utils/filename";
import { createFirstRound, createNextRound, getRoundName } from "./utils/bracket";
import SetupScreen from "./components/SetupScreen";
import MatchupScreen from "./components/MatchupScreen";
import RoundResultsScreen from "./components/RoundResultsScreen";
import WinnerScreen from "./components/WinnerScreen";

const MAX_FOODS = 16;

const initialState: GameState = {
  phase: "setup",
  foods: [],
  rounds: [],
  currentRoundIndex: 0,
  currentMatchupIndex: 0,
  champion: null,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "ADD_FOODS": {
      const remaining = MAX_FOODS - state.foods.length;
      const filesToAdd = action.files.slice(0, remaining);
      const existingNames = state.foods.map((f) => f.name);
      const newFoods: FoodEntry[] = [];

      for (const file of filesToAdd) {
        if (!file.type.startsWith("image/")) continue;
        const rawName = filenameToDisplayName(file.name);
        const name = deduplicateName(rawName, [...existingNames, ...newFoods.map((f) => f.name)]);
        newFoods.push({
          id: crypto.randomUUID(),
          name,
          imageUrl: URL.createObjectURL(file),
        });
      }

      return { ...state, foods: [...state.foods, ...newFoods] };
    }

    case "REMOVE_FOOD": {
      const food = state.foods.find((f) => f.id === action.id);
      if (food) URL.revokeObjectURL(food.imageUrl);
      return { ...state, foods: state.foods.filter((f) => f.id !== action.id) };
    }

    case "START_TOURNAMENT": {
      if (state.foods.length !== MAX_FOODS) return state;
      const firstRound = createFirstRound(state.foods);
      return {
        ...state,
        phase: "playing",
        rounds: [firstRound],
        currentRoundIndex: 0,
        currentMatchupIndex: 0,
      };
    }

    case "PICK_WINNER": {
      const rounds = [...state.rounds];
      const currentRound = { ...rounds[state.currentRoundIndex] };
      const matchups = [...currentRound.matchups];
      const matchup = { ...matchups[state.currentMatchupIndex] };

      const winner =
        matchup.food1.id === action.winnerId ? matchup.food1 : matchup.food2;
      matchup.winner = winner;
      matchups[state.currentMatchupIndex] = matchup;
      currentRound.matchups = matchups;
      rounds[state.currentRoundIndex] = currentRound;

      const isLastMatchup = state.currentMatchupIndex === currentRound.matchups.length - 1;

      if (!isLastMatchup) {
        return {
          ...state,
          rounds,
          currentMatchupIndex: state.currentMatchupIndex + 1,
        };
      }

      // Last matchup of the round
      if (currentRound.matchups.length === 1) {
        // Final round — we have a champion
        return {
          ...state,
          rounds,
          phase: "winner",
          champion: winner,
        };
      }

      // Last matchup of a non-final round — show results
      return {
        ...state,
        rounds,
        phase: "round_results",
      };
    }

    case "CONTINUE_TO_NEXT_ROUND": {
      const completedRound = state.rounds[state.currentRoundIndex];
      const nextRound = createNextRound(
        completedRound,
        state.foods.length,
        state.currentRoundIndex + 1,
      );
      return {
        ...state,
        phase: "playing",
        rounds: [...state.rounds, nextRound],
        currentRoundIndex: state.currentRoundIndex + 1,
        currentMatchupIndex: 0,
      };
    }

    case "RESET": {
      state.foods.forEach((f) => URL.revokeObjectURL(f.imageUrl));
      return initialState;
    }

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  if (state.phase === "setup") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
        <SetupScreen foods={state.foods} dispatch={dispatch} />
      </div>
    );
  }

  if (state.phase === "round_results") {
    const completedRound = state.rounds[state.currentRoundIndex];
    const nextRoundName = getRoundName(state.foods.length, state.currentRoundIndex + 1);
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
        <RoundResultsScreen
          round={completedRound}
          nextRoundName={nextRoundName}
          dispatch={dispatch}
        />
      </div>
    );
  }

  if (state.phase === "winner" && state.champion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
        <WinnerScreen champion={state.champion} rounds={state.rounds} dispatch={dispatch} />
      </div>
    );
  }

  const currentRound = state.rounds[state.currentRoundIndex];
  const currentMatchup = currentRound.matchups[state.currentMatchupIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <MatchupScreen
        matchup={currentMatchup}
        roundName={currentRound.name}
        matchNumber={state.currentMatchupIndex + 1}
        totalMatches={currentRound.matchups.length}
        dispatch={dispatch}
      />
    </div>
  );
}
