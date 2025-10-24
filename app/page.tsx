import Link from "next/link";

const upcomingMatches = [
  { id: 1, team1: "Team Liquid", team2: "OG Esports", time: "2h 30m", event: "Deadlock Major 2025" },
  { id: 2, team1: "Fnatic", team2: "G2 Esports", time: "4h 15m", event: "Deadlock Pro League" },
  { id: 3, team1: "Cloud9", team2: "TSM", time: "6h 00m", event: "NA Championship" },
];

const recentResults = [
  { id: 1, team1: "Team Spirit", score1: 2, team2: "Virtus.pro", score2: 1, event: "Deadlock Major 2025" },
  { id: 2, team1: "Navi", score1: 2, team2: "FaZe Clan", score2: 0, event: "EU Masters" },
  { id: 3, team1: "Evil Geniuses", score1: 1, team2: "Team Liquid", score2: 2, event: "NA Championship" },
];

const topTeams = [
  { rank: 1, name: "Team Spirit", points: 1850 },
  { rank: 2, name: "Team Liquid", points: 1720 },
  { rank: 3, name: "OG Esports", points: 1680 },
  { rank: 4, name: "Fnatic", points: 1590 },
  { rank: 5, name: "Navi", points: 1540 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Deadlock Esports Hub</h1>
          <p className="text-zinc-400">Your source for competitive Deadlock statistics and match information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Upcoming Matches</h2>
                <Link href="/matches" className="text-orange-500 hover:text-orange-400 text-sm">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {upcomingMatches.map((match) => (
                  <div key={match.id} className="bg-zinc-800 rounded-lg p-4 hover:bg-zinc-750 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-zinc-400">{match.event}</span>
                      <span className="text-xs text-orange-500 font-semibold">{match.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-medium">{match.team1}</span>
                      <span className="text-zinc-500 text-sm">vs</span>
                      <span className="text-white font-medium">{match.team2}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Recent Results</h2>
                <Link href="/matches" className="text-orange-500 hover:text-orange-400 text-sm">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {recentResults.map((match) => (
                  <div key={match.id} className="bg-zinc-800 rounded-lg p-4">
                    <div className="text-xs text-zinc-400 mb-2">{match.event}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-medium">{match.team1}</span>
                      <div className="flex items-center gap-3">
                        <span className={`font-bold ${match.score1 > match.score2 ? 'text-green-500' : 'text-zinc-500'}`}>
                          {match.score1}
                        </span>
                        <span className="text-zinc-600">-</span>
                        <span className={`font-bold ${match.score2 > match.score1 ? 'text-green-500' : 'text-zinc-500'}`}>
                          {match.score2}
                        </span>
                      </div>
                      <span className="text-white font-medium">{match.team2}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Top Teams</h2>
                <Link href="/teams" className="text-orange-500 hover:text-orange-400 text-sm">
                  View All
                </Link>
              </div>
              <div className="space-y-3">
                {topTeams.map((team) => (
                  <div key={team.rank} className="flex items-center justify-between p-3 bg-zinc-800 rounded-lg hover:bg-zinc-750 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-orange-500 font-bold text-lg w-6">#{team.rank}</span>
                      <span className="text-white font-medium">{team.name}</span>
                    </div>
                    <span className="text-zinc-400 text-sm">{team.points}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
              <h2 className="text-2xl font-bold text-white mb-4">Latest News</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="text-white font-medium mb-1">Major Tournament Announced</h3>
                  <p className="text-zinc-400 text-sm">The Deadlock Major 2025 schedule has been revealed...</p>
                  <span className="text-zinc-500 text-xs">2 hours ago</span>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="text-white font-medium mb-1">Team Roster Changes</h3>
                  <p className="text-zinc-400 text-sm">Several top teams announce new player signings...</p>
                  <span className="text-zinc-500 text-xs">5 hours ago</span>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="text-white font-medium mb-1">Patch Notes Released</h3>
                  <p className="text-zinc-400 text-sm">New balance changes affect competitive meta...</p>
                  <span className="text-zinc-500 text-xs">1 day ago</span>
                </div>
              </div>
              <Link href="/news" className="block mt-4 text-orange-500 hover:text-orange-400 text-sm text-center">
                View All News
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
