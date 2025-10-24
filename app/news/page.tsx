const newsArticles = [
  {
    id: 1,
    title: "Deadlock Major 2025 Schedule Announced",
    excerpt: "The highly anticipated Deadlock Major 2025 tournament schedule has been revealed, featuring 16 of the world's best teams competing for a $2 million prize pool. The event will take place in Stockholm, Sweden from March 15-24.",
    date: "2 hours ago",
    category: "Tournament",
    author: "John Smith"
  },
  {
    id: 2,
    title: "Team Spirit Dominates EU Qualifiers",
    excerpt: "Team Spirit showcased their championship form by sweeping through the EU qualifiers without dropping a single series. Their dominant performance has solidified their position as favorites heading into the Major.",
    date: "5 hours ago",
    category: "Results",
    author: "Sarah Johnson"
  },
  {
    id: 3,
    title: "Major Roster Changes Shake Up Competitive Scene",
    excerpt: "Several top-tier teams have announced significant roster changes ahead of the upcoming season. Team Liquid parts ways with their offlaner, while OG Esports welcomes a new mid player from the rising EU scene.",
    date: "8 hours ago",
    category: "Transfers",
    author: "Mike Chen"
  },
  {
    id: 4,
    title: "Patch 2.5 Meta Analysis: What Changed?",
    excerpt: "The latest balance patch has significantly shifted the competitive meta. We break down the hero changes, item adjustments, and what this means for professional play in the coming weeks.",
    date: "1 day ago",
    category: "Analysis",
    author: "Emma Wilson"
  },
  {
    id: 5,
    title: "Interview: Yatoro on Team Spirit's Success",
    excerpt: "We sat down with Team Spirit's star carry player Yatoro to discuss their recent tournament victories, team chemistry, and preparations for the upcoming Major.",
    date: "1 day ago",
    category: "Interview",
    author: "David Lee"
  },
  {
    id: 6,
    title: "NA Championship Finals Preview",
    excerpt: "The North American Championship finals are set, with Cloud9 facing off against TSM in a best-of-five showdown. Both teams have shown incredible form throughout the tournament.",
    date: "2 days ago",
    category: "Preview",
    author: "Alex Turner"
  },
  {
    id: 7,
    title: "Rising Stars: Players to Watch in 2025",
    excerpt: "As the new season approaches, we highlight five up-and-coming players who are making waves in the competitive scene and could become the next generation of superstars.",
    date: "2 days ago",
    category: "Feature",
    author: "Rachel Green"
  },
  {
    id: 8,
    title: "Tournament Organizers Announce New Circuit Format",
    excerpt: "Major changes are coming to the competitive circuit structure for 2025. The new format aims to provide more opportunities for tier-2 teams while maintaining the prestige of top-tier events.",
    date: "3 days ago",
    category: "News",
    author: "Tom Anderson"
  },
];

const categories = ["All", "Tournament", "Results", "Transfers", "Analysis", "Interview", "Preview", "Feature", "News"];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">Latest News</h1>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                category === "All"
                  ? "bg-orange-500 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {newsArticles.map((article) => (
            <div key={article.id} className="bg-zinc-900 rounded-lg border border-zinc-800 p-6 hover:border-zinc-700 transition-colors">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs bg-orange-500 text-white px-2 py-1 rounded font-medium">
                  {article.category}
                </span>
                <span className="text-xs text-zinc-500">{article.date}</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-3 hover:text-orange-500 transition-colors cursor-pointer">
                {article.title}
              </h2>
              <p className="text-zinc-400 text-sm mb-4 line-clamp-3">
                {article.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-500">By {article.author}</span>
                <button className="text-orange-500 hover:text-orange-400 text-sm font-medium">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
