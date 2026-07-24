"use client";

import * as React from "react";
import { Talent, TalentCategory } from "@/types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Search,
  MapPin,
  ExternalLink,
  Play,
  Eye,
  Flame,
  Compass,
  MessageSquare,
} from "lucide-react";
import Image from "next/image";

const MOCK_TALENTS: Talent[] = [
  // Music
  {
    id: "talent-1",
    name: "DJ Kalonje Jnr",
    category: "music",
    title: "Afrobeat & Reggae DJ / Producer",
    description:
      "Creating electrifying mixes and production tracks. Specializing in blending local gengetone vibes with modern Afrobeat rhythms.",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    location: "Rongai Town",
    portfolioUrl: "https://soundcloud.com",
    mediaUrl:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=60",
    mediaType: "image",
  },
  {
    id: "talent-2",
    name: "Mercy Wambui",
    category: "music",
    title: "Acoustic Soloist & Songwriter",
    description:
      "Soulful vocals and acoustic guitar performance. Performing Swahili folk-fusion and writing original inspirational music.",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    location: "Kampi ya Moto",
    portfolioUrl: "https://youtube.com",
    mediaUrl:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=60",
    mediaType: "image",
  },
  // Football
  {
    id: "talent-3",
    name: "Victor Wanyama Okeyo",
    category: "football",
    title: "Midfielder - Rongai AllStars FC",
    description:
      "Highly energetic box-to-box midfielder. Leading playmaker with excellent vision, dribbling skills, and team leadership.",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    location: "Visoi Ward",
    mediaUrl:
      "https://images.unsplash.com/photo-1624280157150-4d1ed8632989?w=600&auto=format&fit=crop&q=60",
    mediaType: "image",
  },
  {
    id: "talent-4",
    name: "Dennis Kemboi",
    category: "football",
    title: "Goalkeeper - Solai United",
    description:
      "Agile shot-stopper. Specialized in penalty saves and quick counter-attack distributions. Looking for professional league trials.",
    avatarUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face",
    location: "Solai",
    mediaUrl:
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=600&auto=format&fit=crop&q=60",
    mediaType: "image",
  },
  // Businesses
  {
    id: "talent-5",
    name: "Brian Bett",
    category: "businesses",
    title: "SmartFarm Agribusiness Solutions",
    description:
      "Supplying organic farm inputs, solar-powered greenhouse kits, and providing consultancy on modern drip irrigation setups.",
    avatarUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    location: "Mosop Ward",
    portfolioUrl: "https://smartfarm.example.com",
    mediaUrl:
      "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=600&auto=format&fit=crop&q=60",
    mediaType: "image",
  },
  {
    id: "talent-6",
    name: "Faith Chepkemoi",
    category: "businesses",
    title: "Chep Fashion Design",
    description:
      "Designing bespoke African print wear, wedding gowns, and official corporate wear using high-quality local fabrics.",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    location: "Rongai Town",
    mediaUrl:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop&q=60",
    mediaType: "image",
  },
  // Art
  {
    id: "talent-7",
    name: "Emmanuel Kiprop",
    category: "art",
    title: "Wood Carver & Fine Artist",
    description:
      "Specialized in realistic charcoal portraits and traditional wood carvings. Bringing local wildlife and culture to life.",
    avatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
    location: "Menengai West",
    mediaUrl:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&auto=format&fit=crop&q=60",
    mediaType: "image",
  },
  // Photography
  {
    id: "talent-8",
    name: "Grace Mwangi",
    category: "photography",
    title: "Wildlife & Landscape Photographer",
    description:
      "Capturing the beauty of Solai, Crater Menengai, and Rongai's everyday life. Open for event bookings and stock licenses.",
    avatarUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    location: "Solai",
    portfolioUrl: "https://instagram.com",
    mediaUrl:
      "https://images.unsplash.com/photo-1566296524462-e0a341bf65e6?w=600&auto=format&fit=crop&q=60",
    mediaType: "image",
  },
];

export function TalentGrid() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<
    TalentCategory | "all"
  >("all");
  const [activeMedia, setActiveMedia] = React.useState<string | null>(null);

  const categories: (TalentCategory | "all")[] = [
    "all",
    "music",
    "football",
    "businesses",
    "art",
    "photography",
  ];

  const filteredTalents = React.useMemo(() => {
    return MOCK_TALENTS.filter((tal) => {
      const matchesSearch =
        tal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tal.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tal.location.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || tal.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Filters and Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-white/40 dark:bg-zinc-950/40 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 backdrop-blur-xl">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400 dark:text-zinc-550 pointer-events-none" />
          <input
            type="text"
            placeholder="Search talents by name, skill, or town..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-white/50 dark:bg-zinc-900/50 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-base text-zinc-850 dark:text-zinc-100 placeholder:text-zinc-400"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <Compass className="w-4 h-4 text-zinc-500 flex-shrink-0 hidden md:block" />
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

      {/* Grid of Talents */}
      {filteredTalents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTalents.map((talent) => (
            <Card
              key={talent.id}
              className="overflow-hidden border-zinc-200/80 dark:border-zinc-800/80 flex flex-col group hover:-translate-y-1 duration-300"
            >
              {talent.mediaUrl && (
                <div className="relative aspect-video w-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
                  <Image
                    src={talent.mediaUrl}
                    alt={talent.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80" />

                  {talent.category === "music" && (
                    <button className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-emerald-600/90 text-white flex items-center justify-center backdrop-blur-sm cursor-pointer shadow-lg active:scale-95 hover:bg-emerald-500 transition-all">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>
                  )}

                  <span className="absolute top-3 left-3 bg-black/40 text-white backdrop-blur-md text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md border border-white/10 capitalize">
                    {talent.category}
                  </span>
                </div>
              )}

              <CardHeader className="pt-4 pb-2">
                <div className="flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-emerald-500/20 bg-zinc-100 flex-shrink-0">
                    <Image
                      src={talent.avatarUrl}
                      alt={talent.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <CardTitle className="text-base font-bold text-zinc-900 dark:text-zinc-100 truncate group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                      {talent.name}
                    </CardTitle>
                    <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                      <span className="truncate">{talent.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex-1 pb-4 pt-1">
                <h4 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 line-clamp-1 mb-1">
                  {talent.title}
                </h4>
                <p className="text-zinc-650 dark:text-zinc-400 text-xs leading-relaxed line-clamp-3">
                  {talent.description}
                </p>
              </CardContent>

              <div className="mt-auto px-6 py-4 border-t border-zinc-50 dark:border-zinc-900/60 bg-zinc-50/20 dark:bg-zinc-950/20 flex items-center justify-between">
                <span className="inline-flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <Flame className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                  Trending Showcase
                </span>

                {talent.portfolioUrl ? (
                  <a
                    href={talent.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-semibold text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-450 gap-1 transition-colors"
                  >
                    View Portfolio
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <button className="inline-flex items-center text-xs font-semibold text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-450 gap-1 transition-colors cursor-pointer bg-transparent border-none">
                    <MessageSquare className="w-3 h-3" />
                    Contact
                  </button>
                )}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white/40 dark:bg-zinc-950/40 rounded-2xl border border-zinc-100 dark:border-zinc-850 backdrop-blur-md">
          <Flame className="w-12 h-12 text-zinc-350 dark:text-zinc-600 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">
            No talents found
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-450 max-w-sm mx-auto mt-1">
            Try adjusting your search filters or check out another category.
          </p>
        </div>
      )}
    </div>
  );
}
