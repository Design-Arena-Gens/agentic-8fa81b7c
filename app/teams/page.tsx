import Link from "next/link";

const teams = [
  {
    rank: 1,
    name: "Team Spirit",
    points: 1850,
    wins: 45,
    losses: 12,
    region: "EU",
    recentForm: ["W", "W", "W", "L", "W"]
  },
  {
    rank: 2,
    name: "Team Liquid",
    points: 1720,
    wins: 42,
    losses: 15,
    region: "EU",
    recentForm: ["W", "W", "L", "W", "W"]
  },
  {
    rank: 3,
    name: "OG Esports",
    points: 1680,
    wins: 40,
    losses: 17,
    region: "EU",
    recentForm: ["W", "L", "W", "W", "W"]
  },
  {
    rank: 4,
    name: "Fnatic",
    points: 1590,
    wins: 38,
    losses: 19,
    region: "EU",
    recentForm: ["L", "W", "W", "W", "L"]
  },
  {
    rank: 5,
    name: "Navi",
    points: 1540,
    wins: 36,
    losses: 21,
    region: "EU",
    recentForm: ["W", "W", "W", "W", "L"]
  },
  {
    rank: 6,
    name: "Cloud9",
    points: 1480,
    wins: 35,
    losses: 22,
    region: "NA",
    recentForm: ["W", "L", "W", "L", "W"]
  },
  {
    rank: 7,
    name: "TSM",
    points: 1420,
    wins: 33,
    losses: 24,
    region: "NA",
    recentForm: ["L", "W", "W", "L", "W"]
  },
  {
    rank: 8,
    name: "G2 Esports",
    points: 1380,
    wins: 32,
    losses: 25,
    region: "EU",
    recentForm: ["W", "W", "L", "L", "W"]
  },
  {
    rank: 9,
    name: "Evil Geniuses",
    points: 1340,
    wins: 31,
    losses: 26,
    region: "NA",
    recentForm: ["L", "L", "W", "W", "L"]
  },
  {
    rank: 10,
    name: "Virtus.pro",
    points: 1290,
    wins: 29,
    losses: 28,
    region: "EU",
    recentForm: ["L", "W", "L", "W", "L"]
  },
];

export default function TeamsPage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">Team Rankings</h1>

        <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zinc-800 border-b border-zinc-700">
                <tr>
                  <th className="text-left py-4 px-6 text-zinc-400 font-semibold text-sm">Rank</th>
                  <th className="text-left py-4 px-6 text-zinc-400 font-semibold text-sm">Team</th>
                  <th className="text-left py-4 px-6 text-zinc-400 font-semibold text-sm">Region</th>
                  <th className="text-center py-4 px-6 text-zinc-400 font-semibold text-sm">Points</th>
                  <th className="text-center py-4 px-6 text-zinc-400 font-semibold text-sm">W-L</th>
                  <th className="text-center py-4 px-6 text-zinc-400 font-semibold text-sm">Win Rate</th>
                  <th className="text-center py-4 px-6 text-zinc-400 font-semibold text-sm">Recent Form</th>
                </tr>
              </thead>
              <tbody>
                {teams.map((team) => {
                  const winRate = ((team.wins / (team.wins + team.losses)) * 100).toFixed(1);
                  return (
                    <tr key={team.rank} className="border-b border-zinc-800 hover:bg-zinc-850 transition-colors">
                      <td className="py-4 px-6">
                        <span className="text-orange-500 font-bold text-lg">#{team.rank}</span>
                      </td>
                      <td className="py-4 px-6">
                        <Link href={`/teams/${team.name.toLowerCase().replace(/\s+/g, '-')}`} className="text-white font-semibold hover:text-orange-500 transition-colors">
                          {team.name}
                        </Link>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-zinc-400 text-sm">{team.region}</span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="text-white font-medium">{team.points}</span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="text-zinc-300">{team.wins}-{team.losses}</span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="text-green-500 font-medium">{winRate}%</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-center gap-1">
                          {team.recentForm.map((result, idx) => (
                            <div
                              key={idx}
                              className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${
                                result === "W" ? "bg-green-600 text-white" : "bg-red-600 text-white"
                              }`}
                            >
                              {result}
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
