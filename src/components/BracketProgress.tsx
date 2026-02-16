interface BracketProgressProps {
  roundName: string;
  matchNumber: number;
  totalMatches: number;
}

export default function BracketProgress({ roundName, matchNumber, totalMatches }: BracketProgressProps) {
  const progress = ((matchNumber) / totalMatches) * 100;

  return (
    <div className="text-center mb-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-1">{roundName}</h2>
      <p className="text-gray-500 mb-3">
        Match {matchNumber} of {totalMatches}
      </p>
      <div className="w-64 mx-auto h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-amber-500 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
