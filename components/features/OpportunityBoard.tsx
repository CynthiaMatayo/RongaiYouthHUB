"use client";

import * as React from "react";
import { Opportunity, OpportunityCategory } from "@/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge"; // Dumb badge inline or built here
import { Search, Filter, Calendar, MapPin, Building, ArrowRight, BookOpen, Briefcase, Award, GraduationCap, FileText, CheckCircle2 } from "lucide-react";

// Inline Badge component for simplicity and decoupling
function CategoryBadge({ category }: { category: OpportunityCategory }) {
  const styles: Record<OpportunityCategory, string> = {
    jobs: "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-500/20",
    scholarships: "bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400 border border-purple-500/20",
    tenders: "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border border-amber-500/20",
    attachment: "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 border border-indigo-500/20",
    training: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-500/20",
    "government programs": "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-450 border border-rose-500/20",
  };

  const icons: Record<OpportunityCategory, React.ReactNode> = {
    jobs: <Briefcase className="w-3.5 h-3.5 mr-1" />,
    scholarships: <GraduationCap className="w-3.5 h-3.5 mr-1" />,
    tenders: <FileText className="w-3.5 h-3.5 mr-1" />,
    attachment: <Award className="w-3.5 h-3.5 mr-1" />,
    training: <BookOpen className="w-3.5 h-3.5 mr-1" />,
    "government programs": <CheckCircle2 className="w-3.5 h-3.5 mr-1" />,
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${styles[category]}`}>
      {icons[category]}
      {category}
    </span>
  );
}

const MOCK_OPPORTUNITIES: Opportunity[] = [
  // Jobs
  {
    id: "job-1",
    title: "Community Outreach Officer",
    category: "jobs",
    organization: "Rongai Youth Hub Development",
    location: "Rongai Town",
    description: "Coordinate youth workshops, handle event management, and engage local youth groups in developmental activities across Rongai constituency.",
    deadline: "2026-08-25",
    requirements: ["Diploma in Social Work or related", "Fluent in Swahili & English", "Strong communication skills"],
    featured: true,
  },
  {
    id: "job-2",
    title: "Junior Accountant",
    category: "jobs",
    organization: "Solai Group of Companies",
    location: "Solai",
    description: "Manage daily ledger postings, coordinate petty cash, and support the finance director in tax and audit preparation.",
    deadline: "2026-09-02",
    requirements: ["CPA Part II or Bachelor's in Finance", "Knowledge of QuickBooks", "1 year experience in accounting"],
  },
  {
    id: "job-3",
    title: "Customer Support Agent",
    category: "jobs",
    organization: "Menengai Digital Logistics",
    location: "Kampi ya Moto",
    description: "Handle incoming customer inquiries, manage shipment bookings, and resolve basic delivery complaints via email and phone.",
    deadline: "2026-08-20",
    requirements: ["KCSE Grade C and above", "Computer literate", "Excellent customer relationship skills"],
  },
  // Scholarships
  {
    id: "schol-1",
    title: "Equity Wings to Fly 2026",
    category: "scholarships",
    organization: "Equity Group Foundation",
    location: "Nakuru County",
    description: "Comprehensive scholarship cover for outstanding post-secondary youth pursuing technical courses in recognized institutions.",
    deadline: "2026-09-15",
    requirements: ["Must be a Rongai resident", "KCSE mean grade C+ and above", "Demonstrate financial need"],
    featured: true,
  },
  {
    id: "schol-2",
    title: "Rongai Constituency CDF Bursary",
    category: "scholarships",
    organization: "Rongai CDF Board",
    location: "All Wards",
    description: "Financial support for college and university students resident in Rongai Constituency. Priority given to vulnerable youth.",
    deadline: "2026-09-30",
    requirements: ["Fully filled CDF Bursary application form", "Copy of School ID/Admission Letter", "Letter from Area Chief"],
  },
  // Tenders
  {
    id: "tender-1",
    title: "Supply of Computers & Tech Accessories",
    category: "tenders",
    organization: "Ministry of ICT - Rongai Hub Project",
    location: "Rongai Town Hub",
    description: "Supply, installation, and commissioning of 20 modern desktop computers, networking hardware, and tech accessories.",
    deadline: "2026-08-29",
    requirements: ["Registered youth-owned business (AGPO certificate)", "Valid tax compliance certificate", "Company profile showing tech supply track record"],
    featured: true,
  },
  {
    id: "tender-2",
    title: "Drilling & Equipping of Community Borehole",
    category: "tenders",
    organization: "Nakuru County Government - Rongai Office",
    location: "Visoi Ward",
    description: "Contract for drilling, casing, and solar-power equipping of a 150m deep borehole in Visoi Ward.",
    deadline: "2026-08-10",
    requirements: ["NCA Grade 6 Water Engineering certificate", "Proven drill rigs ownership/lease", "Bid bond of KES 50,000"],
  },
  // Attachments
  {
    id: "attach-1",
    title: "Information Technology Intern",
    category: "attachment",
    organization: "Rongai Youth Hub",
    location: "Kampi ya Moto",
    description: "Three-month paid attachment. Assist in network maintenance, web content management, and troubleshooting software issues for hub members.",
    deadline: "2026-09-18",
    requirements: ["Ongoing study in BSC IT or Computer Science", "Basic knowledge of React & Next.js", "Proactive learner"],
  },
  {
    id: "attach-2",
    title: "Clinical Medicine Intern",
    category: "attachment",
    organization: "Rongai Sub-County Hospital",
    location: "Rongai Town",
    description: "Clinical attachment covering wards rotation, OPD management, and pharmacy stock control under senior medical officers.",
    deadline: "2026-09-22",
    requirements: ["Ongoing study in Clinical Medicine or Nursing", "Recommendation letter from college", "Valid student insurance cover"],
  },
  // Training
  {
    id: "train-1",
    title: "Web Development Boot Camp",
    category: "training",
    organization: "Rongai Youth Hub",
    location: "Online & In-Person",
    description: "Intensive 6-week programming boot camp covering HTML, CSS, JavaScript, Tailwind, and React. Graduates receive job placement assistance.",
    deadline: "2026-08-15",
    requirements: ["Own laptop (minimum 4GB RAM)", "Basic computer literacy", "Commitment to 4 hours daily"],
    featured: true,
  },
  {
    id: "train-2",
    title: "Climate-Smart Agriculture Seminar",
    category: "training",
    organization: "Solai Organic Farm Institute",
    location: "Solai Ward",
    description: "Practical training on drip irrigation, greenhouse tomato farming, organic fertilizers, and market access for young farmers.",
    deadline: "2026-09-05",
    requirements: ["Keen interest in agribusiness", "Avail physical attendance for 3 Saturdays", "No prior farming experience needed"],
  },
  // Government Programs
  {
    id: "gov-1",
    title: "Youth Enterprise Development Fund Loans",
    category: "government programs",
    organization: "YEDF Board Kenya",
    location: "Rongai Constituency",
    description: "Access interest-free group loans and low-interest business expansion loans of up to KES 500,000 to jumpstart entrepreneurship.",
    deadline: "2026-12-31",
    requirements: ["Youth group of minimum 5 members aged 18-35", "Group registered with Social Services", "KRA PIN certificates for officials"],
  },
  {
    id: "gov-2",
    title: "Ajira Digital Program Training",
    category: "government programs",
    organization: "Ministry of ICT, Innovation & Youth Affairs",
    location: "Kampi ya Moto Hub",
    description: "Nationwide program empowering youth to work online. Learn article writing, transcription, virtual assistance, and digital marketing.",
    deadline: "2026-08-01",
    requirements: ["National ID card", "Basic English writing skills", "Access to internet/computer"],
  },
];

export function OpportunityBoard() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<OpportunityCategory | "all">("all");
  const [visibleCount, setVisibleCount] = React.useState(4);

  // Filters logic
  const filteredOpportunities = React.useMemo(() => {
    return MOCK_OPPORTUNITIES.filter((opp) => {
      const matchesSearch =
        opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        opp.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        opp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        opp.requirements.some((req) => req.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory = selectedCategory === "all" || opp.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  // Handle Load More
  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const hasMore = filteredOpportunities.length > visibleCount;
  const currentOpportunities = filteredOpportunities.slice(0, visibleCount);

  const categories: (OpportunityCategory | "all")[] = [
    "all",
    "jobs",
    "scholarships",
    "tenders",
    "attachment",
    "training",
    "government programs",
  ];

  return (
    <div className="space-y-8">
      {/* Search and Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-white/40 dark:bg-zinc-950/40 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 backdrop-blur-xl">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400 dark:text-zinc-550 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by title, requirements, keyword..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setVisibleCount(4); // Reset view count on search
            }}
            className="w-full h-12 pl-12 pr-4 bg-white/50 dark:bg-zinc-900/50 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-base text-zinc-850 dark:text-zinc-100 placeholder:text-zinc-400"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-zinc-500 flex-shrink-0 hidden md:block" />
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(4); // Reset view count on category change
                }}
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

      {/* Grid List */}
      {currentOpportunities.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentOpportunities.map((opp) => (
            <Card
              key={opp.id}
              className={`flex flex-col border transition-all duration-300 group hover:-translate-y-1 ${
                opp.featured
                  ? "border-emerald-500/30 dark:border-emerald-500/20 bg-gradient-to-br from-white/80 to-emerald-50/10 dark:from-zinc-950/80 dark:to-emerald-950/5 shadow-md shadow-emerald-500/5 hover:border-emerald-500/50"
                  : "border-zinc-200/80 dark:border-zinc-800/80"
              }`}
            >
              <CardHeader className="relative pb-4">
                {opp.featured && (
                  <span className="absolute top-4 right-6 bg-emerald-600 text-white text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded">
                    Featured
                  </span>
                )}
                <div className="mb-2">
                  <CategoryBadge category={opp.category} />
                </div>
                <CardTitle className="text-xl font-bold group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {opp.title}
                </CardTitle>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-emerald-500" />
                    {opp.organization}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-500" />
                    {opp.location}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="flex-1 pb-4">
                <p className="text-zinc-650 dark:text-zinc-350 text-sm leading-relaxed mb-4 line-clamp-3">
                  {opp.description}
                </p>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider">
                    Requirements
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {opp.requirements.map((req, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-zinc-100 dark:bg-zinc-900 text-zinc-750 dark:text-zinc-300 border border-zinc-200/40 dark:border-zinc-800/40"
                      >
                        {req}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="pt-4 flex items-center justify-between border-t border-zinc-50 dark:border-zinc-900/60 mt-auto bg-zinc-50/30 dark:bg-zinc-950/20 px-6 py-4">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-rose-500 dark:text-rose-450">
                  <Calendar className="w-4 h-4" />
                  Deadline: {opp.deadline}
                </span>

                <Button variant="ghost" size="sm" className="h-9 px-3 group/btn hover:text-emerald-500">
                  Apply Now
                  <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white/40 dark:bg-zinc-950/40 rounded-2xl border border-zinc-100 dark:border-zinc-850 backdrop-blur-md">
          <Briefcase className="w-12 h-12 text-zinc-350 dark:text-zinc-600 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">No opportunities found</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-450 max-w-sm mx-auto mt-1">
            Try adjusting your search criteria or category filter to discover other opportunities.
          </p>
        </div>
      )}

      {/* Load More Button */}
      {hasMore && (
        <div className="text-center pt-4">
          <Button onClick={handleLoadMore} variant="outline" className="px-8 border-emerald-500/20 hover:border-emerald-500/40 dark:border-emerald-500/10 dark:hover:border-emerald-500/20 hover:bg-emerald-500/5 dark:hover:bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 font-semibold shadow-sm">
            Load More Opportunities
          </Button>
        </div>
      )}
    </div>
  );
}
