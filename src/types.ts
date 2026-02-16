export interface FoodEntry {
  id: string;
  name: string;
  imageUrl: string;
}

export interface Matchup {
  id: string;
  food1: FoodEntry;
  food2: FoodEntry;
  winner: FoodEntry | null;
}

export interface Round {
  name: string;
  matchups: Matchup[];
}

export type GamePhase = "setup" | "playing" | "round_results" | "winner";

export interface GameState {
  phase: GamePhase;
  foods: FoodEntry[];
  rounds: Round[];
  currentRoundIndex: number;
  currentMatchupIndex: number;
  champion: FoodEntry | null;
}

export type GameAction =
  | { type: "ADD_FOODS"; files: File[] }
  | { type: "REMOVE_FOOD"; id: string }
  | { type: "START_TOURNAMENT" }
  | { type: "PICK_WINNER"; winnerId: string }
  | { type: "CONTINUE_TO_NEXT_ROUND" }
  | { type: "RESET" };
