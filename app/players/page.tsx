import Link from "next/link";

const players = [
  {
    rank: 1,
    name: "Yatoro",
    team: "Team Spirit",
    role: "Carry",
    kda: 4.2,
    avgKills: 12.5,
    avgDeaths: 3.2,
    avgAssists: 8.9,
    winRate: 68.5
  },
  {
    rank: 2,
    name: "MATUMBAMAN",
    team: "Team Liquid",
    role: "Carry",
    kda: 3.9,
    avgKills: 11.8,
    avgDeaths: 3.5,
    avgAssists: 8.2,
    winRate: 65.2
  },
  {
    rank: 3,
    name: "Collapse",
    team: "Team Spirit",
    role: "Offlane",
    kda: 3.7,
    avgKills: 8.4,
    avgDeaths: 3.8,
    avgAssists: 10.5,
    winRate: 67.8
  },
  {
    rank: 4,
    name: "Topson",
    team: "OG Esports",
    role: "Mid",
    kda: 4.1,
    avgKills: 10.2,
    avgDeaths: 3.1,
    avgAssists: 9.8,
    winRate: 64.5
  },
  {
    rank: 5,
    name: "Puppey",
    team: "Team Secret",
    role: "Support",
    kda: 3.2,
    avgKills: 3.5,
    avgDeaths: 4.2,
    avgAssists: 13.8,
    winRate: 62.1
  },
  {
    rank: 6,
    name: "Arteezy",
    team: "Evil Geniuses",
    role: "Carry",
    kda: 3.8,
    avgKills: 11.2,
    avgDeaths: 3.6,
    avgAssists: 7.8,
    winRate: 61.5
  },
  {
    rank: 7,
    name: "Ceb",
    team: "OG Esports",
    role: "Offlane",
    kda: 3.5,
    avgKills: 7.8,
    avgDeaths: 3.9,
    avgAssists: 11.2,
    winRate: 63.8
  },
  {
    rank: 8,
    name: "Nisha",
    team: "Team Secret",
    role: "Mid",
    kda: 3.9,
    avgKills: 10.5,
    avgDeaths: 3.3,
    avgAssists: 8.5,
    winRate: 62.4
  },
  {
    rank: 9,
    name: "JerAx",
    team: "OG Esports",
    role: "Support",
    kda: 3.4,
    avgKills: 4.2,
    avgDeaths: 4.5,
    avgAssists: 14.5,
    winRate: 64.2
  },
  {
    rank: 10,
    name: "Miracle",
    team: "Nigma",
    role: "Carry",
    kda: 3.7,
    avgKills: 11.0,
    avgDeaths: 3.7,
    avgAssists: 7.5,
    winRate: 60.8
  },
];

export default function PlayersPage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">Player Rankings</h1>

        <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zinc-800 border-b border-zinc-700">
                <tr>
                  <th className="text-left py-4 px-6 text-zinc-400 font-semibold text-sm">Rank</th>
                  <th className="text-left py-4 px-6 text-zinc-400 font-semibold text-sm">Player</th>
                  <th className="text-left py-4 px-6 text-zinc-400 font-semibold text-sm">Team</th>
                  <th className="text-center py-4 px-6 text-zinc-400 font-semibold text-sm">Role</th>
                  <th className="text-center py-4 px-6 text-zinc-400 font-semibold text-sm">KDA</th>
                  <th className="text-center py-4 px-6 text-zinc-400 font-semibold text-sm">K/D/A</th>
                  <th className="text-center py-4 px-6 text-zinc-400 font-semibold text-sm">Win Rate</th>
                </tr>
              </thead>
              <tbody>
                {players.map((player) => (
                  <tr key={player.rank} className="border-b border-zinc-800 hover:bg-zinc-850 transition-colors">
                    <td className="py-4 px-6">
                      <span className="text-orange-500 font-bold text-lg">#{player.rank}</span>
                    </td>
                    <td className="py-4 px-6">
                      <Link href={`/players/${player.name.toLowerCase()}`} className="text-white font-semibold hover:text-orange-500 transition-colors">
                        {player.name}
                      </Link>
                    </td>
                    <td className="py-4 px-6">
                      <Link href={`/teams/${player.team.toLowerCase().replace(/\s+/g, '-')}`} className="text-zinc-400 hover:text-orange-500 transition-colors text-sm">
                        {player.team}
                      </Link>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded">{player.role}</span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-green-500 font-bold">{player.kda.toFixed(1)}</span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-zinc-300 text-sm">
                        {player.avgKills.toFixed(1)} / {player.avgDeaths.toFixed(1)} / {player.avgAssists.toFixed(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-green-500 font-medium">{player.winRate.toFixed(1)}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
