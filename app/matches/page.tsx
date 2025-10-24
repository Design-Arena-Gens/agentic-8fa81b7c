import Link from "next/link";

const matches = [
  {
    id: 1,
    team1: "Team Liquid",
    team2: "OG Esports",
    score1: null,
    score2: null,
    time: "2h 30m",
    status: "upcoming",
    event: "Deadlock Major 2025",
    format: "BO3"
  },
  {
    id: 2,
    team1: "Fnatic",
    team2: "G2 Esports",
    score1: null,
    score2: null,
    time: "4h 15m",
    status: "upcoming",
    event: "Deadlock Pro League",
    format: "BO3"
  },
  {
    id: 3,
    team1: "Cloud9",
    team2: "TSM",
    score1: null,
    score2: null,
    time: "6h 00m",
    status: "upcoming",
    event: "NA Championship",
    format: "BO5"
  },
  {
    id: 4,
    team1: "Team Spirit",
    team2: "Virtus.pro",
    score1: 2,
    score2: 1,
    time: "Finished",
    status: "completed",
    event: "Deadlock Major 2025",
    format: "BO3"
  },
  {
    id: 5,
    team1: "Navi",
    team2: "FaZe Clan",
    score1: 2,
    score2: 0,
    time: "Finished",
    status: "completed",
    event: "EU Masters",
    format: "BO3"
  },
  {
    id: 6,
    team1: "Evil Geniuses",
    team2: "Team Liquid",
    score1: 1,
    score2: 2,
    time: "Finished",
    status: "completed",
    event: "NA Championship",
    format: "BO3"
  },
  {
    id: 7,
    team1: "100 Thieves",
    team2: "Sentinels",
    score1: 2,
    score2: 1,
    time: "Finished",
    status: "completed",
    event: "NA Championship",
    format: "BO3"
  },
  {
    id: 8,
    team1: "NRG",
    team2: "OpTic Gaming",
    score1: 0,
    score2: 2,
    time: "Finished",
    status: "completed",
    event: "NA Championship",
    format: "BO3"
  },
];

export default function MatchesPage() {
  const upcomingMatches = matches.filter(m => m.status === "upcoming");
  const completedMatches = matches.filter(m => m.status === "completed");

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">Matches</h1>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Upcoming Matches</h2>
          <div className="space-y-4">
            {upcomingMatches.map((match) => (
              <div key={match.id} className="bg-zinc-900 rounded-lg border border-zinc-800 p-6 hover:border-zinc-700 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-zinc-400">{match.event}</span>
                    <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded">{match.format}</span>
                  </div>
                  <span className="text-orange-500 font-semibold">{match.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Link href={`/teams/${match.team1.toLowerCase().replace(/\s+/g, '-')}`} className="text-xl font-bold text-white hover:text-orange-500 transition-colors">
                      {match.team1}
                    </Link>
                  </div>
                  <div className="px-8">
                    <span className="text-zinc-500 text-lg">vs</span>
                  </div>
                  <div className="flex-1 text-right">
                    <Link href={`/teams/${match.team2.toLowerCase().replace(/\s+/g, '-')}`} className="text-xl font-bold text-white hover:text-orange-500 transition-colors">
                      {match.team2}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Recent Results</h2>
          <div className="space-y-4">
            {completedMatches.map((match) => (
              <div key={match.id} className="bg-zinc-900 rounded-lg border border-zinc-800 p-6 hover:border-zinc-700 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-zinc-400">{match.event}</span>
                    <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded">{match.format}</span>
                  </div>
                  <span className="text-zinc-500 text-sm">{match.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Link href={`/teams/${match.team1.toLowerCase().replace(/\s+/g, '-')}`} className="text-xl font-bold text-white hover:text-orange-500 transition-colors">
                      {match.team1}
                    </Link>
                  </div>
                  <div className="flex items-center gap-4 px-8">
                    <span className={`text-2xl font-bold ${match.score1! > match.score2! ? 'text-green-500' : 'text-zinc-500'}`}>
                      {match.score1}
                    </span>
                    <span className="text-zinc-600">-</span>
                    <span className={`text-2xl font-bold ${match.score2! > match.score1! ? 'text-green-500' : 'text-zinc-500'}`}>
                      {match.score2}
                    </span>
                  </div>
                  <div className="flex-1 text-right">
                    <Link href={`/teams/${match.team2.toLowerCase().replace(/\s+/g, '-')}`} className="text-xl font-bold text-white hover:text-orange-500 transition-colors">
                      {match.team2}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
