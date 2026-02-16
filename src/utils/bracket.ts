import type { FoodEntry, Matchup, Round } from "../types";

function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getRoundName(totalEntries: number, roundIndex: number): string {
  const remaining = totalEntries / Math.pow(2, roundIndex);
  if (remaining === 2) return "Final";
  if (remaining === 4) return "Semi Finals";
  if (remaining === 8) return "Quarter Finals";
  return `Round of ${remaining}`;
}

function createMatchups(foods: FoodEntry[]): Matchup[] {
  const matchups: Matchup[] = [];
  for (let i = 0; i < foods.length; i += 2) {
    matchups.push({
      id: crypto.randomUUID(),
      food1: foods[i],
      food2: foods[i + 1],
      winner: null,
    });
  }
  return matchups;
}

export function createFirstRound(foods: FoodEntry[]): Round {
  const shuffled = shuffle(foods);
  return {
    name: getRoundName(foods.length, 0),
    matchups: createMatchups(shuffled),
  };
}

export function createNextRound(
  previousRound: Round,
  totalEntries: number,
  roundIndex: number,
): Round {
  const winners = previousRound.matchups.map((m) => m.winner!);
  return {
    name: getRoundName(totalEntries, roundIndex),
    matchups: createMatchups(winners),
  };
}
