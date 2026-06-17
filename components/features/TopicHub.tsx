"use client";

import * as React from "react";
import { Topic, TopicCategory } from "@/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Heart, MessageSquare, User, Calendar, BookOpen, ChevronRight, X, Sparkles } from "lucide-react";

const MOCK_TOPICS: Topic[] = [
  {
    id: "topic-1",
    title: "Empowering Rongai Youth: Overcoming Substance Abuse",
    category: "Drug abuse solution",
    summary: "Substance abuse affects our potential. Learn about the community support structures, sport alternatives, and rehabilitation programs available in Rongai.",
    author: "Dr. Angela Mwangi",
    date: "2026-06-01",
    readTime: "5 min read",
    likes: 42,
    commentsCount: 18,
    content: `Substance abuse is a multi-faceted challenge affecting many young lives in our community. Overcoming it requires a holistic approach starting with awareness and ending with reintegration.

Key Solutions:
1. **Sports and Creative Arts:** Engaging in football clubs (like Rongai AllStars) or music production at the youth hub keeps minds active and focused.
2. **Safe Spaces:** The Rongai Youth Hub provides guidance counseling and group therapy sessions every Wednesday.
3. **Peer Mentorship:** Restoring hope by letting recovered youth share their victory stories.

If you or your friend needs support, reach out to the sub-county counseling department located at Rongai Town Hospital or drop a confidential note in the hub.`,
  },
  {
    id: "topic-2",
    title: "Agribusiness: Greenhouse Tomato Farming in Solai",
    category: "agriculture",
    summary: "Greenhouse tomato farming offers high returns on small pieces of land. Here is a step-by-step startup guide tailored for Solai soil and climate.",
    author: "Silas Kipkoech",
    date: "2026-05-28",
    readTime: "8 min read",
    likes: 89,
    commentsCount: 34,
    content: `Agriculture is the backbone of Solai. For youth without large tracts of land, greenhouse tomato farming is a highly lucrative option.

Steps to Start:
1. **Soil Testing:** Solai soils are rich but require pH checks. The local agricultural extension office offers tests at KES 500.
2. **Greenhouse Setup:** A standard 8m x 15m greenhouse kit costs around KES 150,000. Youth groups can finance this interest-free through the Youth Enterprise Development Fund (YEDF).
3. **Seed Selection:** Use hybrid seeds like Anna F1 which are highly resistant to wilt diseases and yield up to 15kg per plant.
4. **Drip Irrigation:** Conserves water and ensures uniform feeding of nutrients.

With a good crop cycle, a single greenhouse can generate up to KES 250,000 in net profit over 6 months.`,
  },
  {
    id: "topic-3",
    title: "Top 5 Low-Capital Business Ideas in Rongai Town",
    category: "business idea",
    summary: "Starting a business doesn't require millions. Explore these low-capital, high-demand business ideas that you can launch with under KES 10,000.",
    author: "Faith Chepkemoi",
    date: "2026-06-03",
    readTime: "6 min read",
    likes: 124,
    commentsCount: 56,
    content: `Rongai is growing fast, and with growth comes opportunity. You don't need a huge capital to start a profitable business. Here are five ideas:

1. **Digital Services & Freelancing:** Using the hub's free Wi-Fi and computers to offer translation, graphic design, or writing services.
2. **Fresh Juice & Fruit Parlor:** Capital needed is around KES 5,000 for a blender and initial stock of fresh fruits from Solai.
3. **Ergonomic Smart Repairs:** Mobile phone and laptop software flashing and screen repairs.
4. **Agri-Brokerage:** Sourcing fresh milk or vegetables directly from Solai farms and supplying estates in Rongai Town.
5. **Thrift Fashion Curation (Mitumba):** Curing high-quality unique thrift wear and marketing via Instagram and TikTok.

Consistency and customer service are the keys to scaling these small ventures.`,
  },
  {
    id: "topic-4",
    title: "Leadership: Leading from the Front in Youth Groups",
    category: "leadership",
    summary: "Youth groups are the building blocks of community empowerment. Learn how to cultivate integrity, resolve conflicts, and drive community projects.",
    author: "Hon. John Kiprop",
    date: "2026-05-15",
    readTime: "4 min read",
    likes: 35,
    commentsCount: 9,
    content: `True leadership is not about power; it is about service. To lead a youth group successfully in Rongai, consider these pillars:

- **Integrity:** Keep transparent financial records. AGPO and government loan approvals depend on audited accounts and trust.
- **Inclusivity:** Ensure both men and women have equal representation in decision-making roles.
- **Action-Oriented:** Focus on projects that yield visible results, such as clean-up drives, tree planting, or group agribusiness.

Sign up for our Monthly Leadership Seminar held every first Saturday at the Rongai Youth Hub.`,
  },
  {
    id: "topic-5",
    title: "Understanding Anxiety & Combating Academic Stress",
    category: "mentalhealth",
    summary: "Academic and financial stress can lead to severe anxiety. Here is how to identify signs of burnout and quick exercises to regain mental balance.",
    author: "Dr. Mercy Korir",
    date: "2026-06-04",
    readTime: "5 min read",
    likes: 72,
    commentsCount: 22,
    content: `Anxiety is a normal response to pressure, but when it becomes overwhelming, it hinders growth. Academic deadlines, search for jobs, and family expectations are major triggers for Rongai youth.

How to Manage:
1. **Box Breathing Technique:** Inhale for 4 seconds, hold for 4, exhale for 4, hold for 4. Repeat 5 times.
2. **Time Boxing:** Break your study or job-hunting hours into 45-minute blocks with 10-minute active breaks.
3. **Connect:** Talk to trusted peers or book a free counseling session at the Youth Hub.

Remember, seeking help is a sign of strength, not weakness.`,
  },
  {
    id: "topic-6",
    title: "Digital Literacy: The Key to Global Opportunities",
    category: "education",
    summary: "The global job market is digital. Explore free platforms to learn coding, virtual assistance, and digital marketing from the comfort of the hub.",
    author: "Dennis Kemboi",
    date: "2026-05-20",
    readTime: "7 min read",
    likes: 56,
    commentsCount: 14,
    content: `You no longer need to travel to Nairobi or overseas to work for global companies. The internet has democratized employment.

Top Free Resources:
- **Google Digital Skills for Africa:** Free certification in digital marketing.
- **ALX Africa:** Free training in software engineering, data science, and Salesforce administration.
- **Ajira Digital:** Learn transcription, data entry, and digital commerce.

Rongai Youth Hub is equipped with high-speed internet and power backups. Visit us daily from 8 AM to 6 PM to access these learning resources.`,
  },
];

export function TopicHub() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<TopicCategory | "all">("all");
  const [activeTopic, setActiveTopic] = React.useState<Topic | null>(null);
  
  // Interactive client-side states for likes/comments
  const [likesState, setLikesState] = React.useState<Record<string, number>>({});
  const [hasLiked, setHasLiked] = React.useState<Record<string, boolean>>({});

  const categories: (TopicCategory | "all")[] = [
    "all",
    "Drug abuse solution",
    "agriculture",
    "business idea",
    "leadership",
    "mentalhealth",
    "education",
  ];

  const filteredTopics = React.useMemo(() => {
    return MOCK_TOPICS.filter((topic) => {
      const matchesSearch =
        topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.author.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === "all" || topic.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid opening the article when liking
    const liked = hasLiked[id];
    setHasLiked((prev) => ({ ...prev, [id]: !liked }));
    setLikesState((prev) => ({
      ...prev,
      [id]: (prev[id] ?? MOCK_TOPICS.find((t) => t.id === id)!.likes) + (liked ? -1 : 1),
    }));
  };

  const getLikesCount = (topic: Topic) => {
    return likesState[topic.id] ?? topic.likes;
  };

  return (
    <div className="space-y-8">
      {/* Search and Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-white/40 dark:bg-zinc-950/40 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 backdrop-blur-xl">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400 dark:text-zinc-550 pointer-events-none" />
          <input
            type="text"
            placeholder="Search discussion topics, guides, articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-white/50 dark:bg-zinc-900/50 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-base text-zinc-850 dark:text-zinc-100 placeholder:text-zinc-400"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <Sparkles className="w-4 h-4 text-zinc-500 flex-shrink-0 hidden md:block" />
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 h-10 rounded-xl text-sm font-semibold capitalize whitespace-nowrap cursor-pointer transition-all duration-250 ${
                  selectedCategory === cat
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-white/60 dark:bg-zinc-900/60 text-zinc-600 dark:text-zinc-400 border border-zinc-150 dark:border-zinc-800/80 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Topics */}
      {filteredTopics.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTopics.map((topic) => (
            <Card
              key={topic.id}
              onClick={() => setActiveTopic(topic)}
              className="border border-zinc-200/80 dark:border-zinc-800/80 hover:-translate-y-1 hover:border-emerald-500/40 dark:hover:border-emerald-500/30 transition-all duration-300 cursor-pointer flex flex-col group"
            >
              <CardHeader className="pb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-500/25 max-w-fit capitalize mb-2">
                  {topic.category}
                </span>
                <CardTitle className="text-lg font-bold group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {topic.title}
                </CardTitle>
                <div className="flex items-center gap-3 text-xs text-zinc-400 dark:text-zinc-500 font-semibold mt-2">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-emerald-500" />
                    {topic.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {topic.date}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="flex-1 pb-4">
                <p className="text-zinc-600 dark:text-zinc-350 text-sm leading-relaxed line-clamp-3">
                  {topic.summary}
                </p>
              </CardContent>

              <div className="px-6 py-4 border-t border-zinc-50 dark:border-zinc-900/60 bg-zinc-50/20 dark:bg-zinc-950/20 flex items-center justify-between mt-auto">
                <div className="flex items-center gap-4">
                  <button
                    onClick={(e) => handleLike(topic.id, e)}
                    className={`flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer border-none bg-transparent ${
                      hasLiked[topic.id]
                        ? "text-rose-500"
                        : "text-zinc-500 hover:text-rose-500 dark:text-zinc-400 dark:hover:text-rose-400"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${hasLiked[topic.id] ? "fill-current" : ""}`} />
                    {getLikesCount(topic)}
                  </button>

                  <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    <MessageSquare className="w-4 h-4" />
                    {topic.commentsCount} comments
                  </span>
                </div>

                <span className="inline-flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform">
                  Read Article
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white/40 dark:bg-zinc-950/40 rounded-2xl border border-zinc-100 dark:border-zinc-850 backdrop-blur-md">
          <BookOpen className="w-12 h-12 text-zinc-350 dark:text-zinc-600 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">No articles found</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-450 max-w-sm mx-auto mt-1">
            We couldn't find any discussions matching your keywords. Start a new query.
          </p>
        </div>
      )}

      {/* Article Detail Modal / Panel */}
      {activeTopic && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-md animate-fadeIn">
          <Card className="w-full max-w-2xl max-h-[85vh] overflow-y-auto border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl relative flex flex-col p-0">
            {/* Header Sticky */}
            <div className="flex items-center justify-between p-6 border-b border-zinc-100 dark:border-zinc-900/60 sticky top-0 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md z-10">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-500/25 capitalize">
                {activeTopic.category}
              </span>
              <button
                onClick={() => setActiveTopic(null)}
                className="w-10 h-10 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 flex items-center justify-center text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-250 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content Body */}
            <CardContent className="p-8 space-y-6 overflow-y-auto">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 leading-tight">
                {activeTopic.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400 border-y border-zinc-100 dark:border-zinc-900 py-3">
                <span className="flex items-center gap-1.5 font-semibold">
                  <User className="w-4 h-4 text-emerald-500" />
                  By {activeTopic.author}
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Calendar className="w-4 h-4" />
                  Published: {activeTopic.date}
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <BookOpen className="w-4 h-4" />
                  {activeTopic.readTime}
                </span>
              </div>

              <div className="prose prose-zinc dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap text-base sm:text-lg">
                {activeTopic.content}
              </div>
            </CardContent>

            {/* Footer Sticky */}
            <div className="p-6 border-t border-zinc-100 dark:border-zinc-900/60 sticky bottom-0 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md flex items-center justify-between z-10">
              <div className="flex items-center gap-6">
                <button
                  onClick={(e) => handleLike(activeTopic.id, e)}
                  className={`flex items-center gap-2 text-sm font-semibold transition-colors cursor-pointer border-none bg-transparent ${
                    hasLiked[activeTopic.id]
                      ? "text-rose-500"
                      : "text-zinc-500 hover:text-rose-500 dark:text-zinc-400 dark:hover:text-rose-450"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${hasLiked[activeTopic.id] ? "fill-current" : ""}`} />
                  {getLikesCount(activeTopic)} Likes
                </button>

                <span className="flex items-center gap-2 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                  <MessageSquare className="w-5 h-5" />
                  {activeTopic.commentsCount} Comments
                </span>
              </div>

              <Button onClick={() => setActiveTopic(null)} variant="secondary" size="sm">
                Close Article
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
