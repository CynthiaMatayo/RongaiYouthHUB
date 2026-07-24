"use client";

import * as React from "react";
import Image from "next/image";
import { OpportunityBoard } from "@/components/features/OpportunityBoard";
import { TalentGrid } from "@/components/features/TalentGrid";
import { TopicHub } from "@/components/features/TopicHub";
import { YouthRegistrationForm } from "@/components/features/YouthRegistrationForm";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Compass,
  Briefcase,
  Flame,
  MessageSquare,
  Sparkles,
  ArrowRight,
  Calendar,
  MapPin,
  TrendingUp,
  Award,
  Users,
  Globe,
} from "lucide-react";

type ActiveTab = "home" | "opportunities" | "talents" | "topics" | "register";

export default function Home() {
  const [activeTab, setActiveTab] = React.useState<ActiveTab>("home");

  // Smooth scroll helper for quick actions
  const navigateToTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300 flex flex-col font-sans">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* HEADER */}
      <header className="sticky top-0 z-40 w-full bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md border-b border-zinc-200/60 dark:border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigateToTab("home")}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-xl shadow-md shadow-emerald-500/20">
              R
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-zinc-100 dark:to-zinc-300 bg-clip-text text-transparent">
                Rongai Youth Hub
              </span>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-450 tracking-wider uppercase -mt-1">
                Empowering the Future
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {[
              {
                id: "home",
                label: "Home",
                icon: <Globe className="w-4 h-4" />,
              },
              {
                id: "opportunities",
                label: "Opportunities",
                icon: <Briefcase className="w-4 h-4" />,
              },
              {
                id: "talents",
                label: "Talent Showcase",
                icon: <Flame className="w-4 h-4" />,
              },
              {
                id: "topics",
                label: "Discussion Hub",
                icon: <MessageSquare className="w-4 h-4" />,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => navigateToTab(tab.id as ActiveTab)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-zinc-100 dark:bg-zinc-900 text-emerald-600 dark:text-emerald-400"
                    : "text-zinc-650 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-900/40"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => navigateToTab("register")}
              variant={activeTab === "register" ? "secondary" : "primary"}
              size="sm"
              className="font-bold text-sm"
            >
              Register Portal
            </Button>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* TAB 1: HOME */}
        {activeTab === "home" && (
          <div className="space-y-16 animate-fadeIn">
            {/* HERO SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-emerald-500 animate-pulse" />
                  Rongai's Premier Youth Platform
                </div>

                <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] text-zinc-900 dark:text-white">
                  Igniting Potential,{" "}
                  <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 bg-clip-text text-transparent">
                    Transforming Lives
                  </span>
                </h1>

                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-zinc-700 dark:text-zinc-300">
                    Our Vision & Statement
                  </h3>
                  <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    To build a vibrant, inclusive, and self-sustaining youth
                    ecosystem in Rongai where young talents are nurtured,
                    digital and agricultural innovations are born, and
                    life-changing economic opportunities are accessible to all.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                  <Button
                    onClick={() => navigateToTab("register")}
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto font-bold shadow-lg shadow-emerald-600/20"
                  >
                    Join the Hub Today
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button
                    onClick={() => navigateToTab("opportunities")}
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto font-bold border-zinc-300 dark:border-zinc-700"
                  >
                    Explore Opportunities
                  </Button>
                </div>
              </div>

              {/* HERO VISUAL GALLERY CAROUSEL-MOCKUP */}
              <div className="lg:col-span-5 relative w-full aspect-square sm:aspect-[4/3] lg:aspect-square bg-zinc-100 dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-xl group">
                <Image
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop&q=80"
                  alt="Rongai Youth Hub Activities"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-emerald-600 px-2.5 py-1 rounded">
                    Youth in Action
                  </span>
                  <h4 className="text-lg font-bold leading-snug">
                    Developing modern skills at the Rongai Tech and Innovation
                    Center.
                  </h4>
                  <p className="text-xs text-zinc-300 font-medium">
                    Free Internet • Workspaces • Mentorship
                  </p>
                </div>
              </div>
            </div>

            {/* GALLERY SECTION */}
            <div className="space-y-6">
              <div className="text-center lg:text-left space-y-1">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
                  Youth & Hub Gallery
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-450 max-w-lg">
                  Capturing moments of growth, sports excellence, and creative
                  business initiatives.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  {
                    url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&auto=format&fit=crop&q=60",
                    title: "Rongai Football Trials",
                    tag: "Sports",
                  },
                  {
                    url: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=400&auto=format&fit=crop&q=60",
                    title: "Music Production Class",
                    tag: "Creative Arts",
                  },
                  {
                    url: "https://images.unsplash.com/photo-1535090467336-9501f96eef89?w=400&auto=format&fit=crop&q=60",
                    title: "Agribusiness Farming",
                    tag: "Agriculture",
                  },
                  {
                    url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&auto=format&fit=crop&q=60",
                    title: "Digital Training Boot Camp",
                    tag: "Technology",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-square sm:aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800/80 bg-zinc-150 dark:bg-zinc-900 group"
                  >
                    <Image
                      src={item.url}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 50vw, 250px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white" />

                    <span className="absolute top-2 left-2 bg-black/50 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded backdrop-blur-md">
                      {item.tag}
                    </span>
                    <h5 className="absolute bottom-2 left-2 right-2 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 truncate">
                      {item.title}
                    </h5>
                  </div>
                ))}
              </div>
            </div>

            {/* DUAL COLUMN: FEATURED OPPORTUNITY & UPCOMING EVENTS */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Column 1: Featured Opportunity */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold flex items-center gap-2 text-zinc-900 dark:text-white">
                    <TrendingUp className="w-5 h-5 text-emerald-500" />
                    Featured Opportunities
                  </h3>
                  <button
                    onClick={() => navigateToTab("opportunities")}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-450 flex items-center gap-1 cursor-pointer bg-transparent border-none"
                  >
                    View All Board
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <Card className="border-emerald-500/20 bg-gradient-to-br from-white to-emerald-50/5 dark:from-zinc-950 dark:to-emerald-950/5 hover:-translate-y-0.5 duration-200">
                    <CardHeader className="pb-2">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-500/20 max-w-fit">
                        Jobs
                      </span>
                      <CardTitle className="text-lg font-bold text-zinc-900 dark:text-white mt-1.5">
                        Community Outreach Officer
                      </CardTitle>
                      <p className="text-xs font-semibold text-zinc-500">
                        Rongai Youth Hub Development • Rongai Town
                      </p>
                    </CardHeader>
                    <CardContent className="pb-4">
                      <p className="text-sm text-zinc-650 dark:text-zinc-350 line-clamp-2 leading-relaxed">
                        Coordinate youth workshops, handle event management, and
                        engage local youth groups in developmental activities...
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-zinc-200/80 dark:border-zinc-800/80 hover:-translate-y-0.5 duration-200">
                    <CardHeader className="pb-2">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400 border border-purple-500/20 max-w-fit">
                        Scholarships
                      </span>
                      <CardTitle className="text-lg font-bold text-zinc-900 dark:text-white mt-1.5">
                        Equity Wings to Fly 2026
                      </CardTitle>
                      <p className="text-xs font-semibold text-zinc-500">
                        Equity Group Foundation • Nakuru County
                      </p>
                    </CardHeader>
                    <CardContent className="pb-4">
                      <p className="text-sm text-zinc-650 dark:text-zinc-350 line-clamp-2 leading-relaxed">
                        Comprehensive scholarship cover for outstanding
                        post-secondary youth pursuing technical courses...
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Column 2: Upcoming Events */}
              <div className="lg:col-span-6 space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2 text-zinc-900 dark:text-white">
                  <Calendar className="w-5 h-5 text-emerald-500" />
                  Upcoming Events
                </h3>

                <div className="space-y-4">
                  {[
                    {
                      date: "Jun 15",
                      time: "9:00 AM - 1:00 PM",
                      title: "Solai Youth Agribusiness Summit",
                      location: "Solai Ward Hall",
                      tag: "Agriculture",
                    },
                    {
                      date: "Jun 18",
                      time: "2:00 PM - 5:00 PM",
                      title: "Web Development Bootcamp Launch",
                      location: "Rongai Hub Tech Room",
                      tag: "Technology",
                    },
                    {
                      date: "Jun 20",
                      time: "10:00 AM - 4:00 PM",
                      title: "GenGetone Auditions & Music Fest",
                      location: "Main Hub Theater",
                      tag: "Creative Arts",
                    },
                  ].map((evt, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700/80 transition-colors"
                    >
                      {/* Date block */}
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex flex-col items-center justify-center font-bold text-sm">
                        <span className="text-base leading-none">
                          {evt.date.split(" ")[1]}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider">
                          {evt.date.split(" ")[0]}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="inline-block text-[9px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-0.5">
                          {evt.tag}
                        </span>
                        <h4 className="text-sm font-bold text-zinc-900 dark:text-white truncate">
                          {evt.title}
                        </h4>
                        <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {evt.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {evt.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* QUICK ENROLL BANNER */}
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl shadow-emerald-700/10">
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-2xl space-y-4">
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  Ready to elevate your talent and career?
                </h2>
                <p className="text-zinc-100 text-sm sm:text-base leading-relaxed">
                  Sign up now to get full access to the Opportunity Board,
                  showcase your portfolio to local businesses, and unlock
                  exclusive training workshops in your Ward.
                </p>
                <div className="pt-2">
                  <Button
                    onClick={() => navigateToTab("register")}
                    variant="glass"
                    size="lg"
                    className="bg-white text-emerald-950 font-bold hover:bg-zinc-100"
                  >
                    Get Registered Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: OPPORTUNITIES */}
        {activeTab === "opportunities" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center md:text-left space-y-1">
              <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
                Opportunity Board
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm sm:text-base max-w-xl">
                Browse latest jobs, scholarships, tenders, training sessions,
                and government empowerment programs.
              </p>
            </div>
            <OpportunityBoard />
          </div>
        )}

        {/* TAB 3: TALENTS */}
        {activeTab === "talents" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center md:text-left space-y-1">
              <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
                Youth Talent Showcase
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm sm:text-base max-w-xl">
                Discover local musicians, business innovators, football players,
                artists, and photographers from Rongai.
              </p>
            </div>
            <TalentGrid />
          </div>
        )}

        {/* TAB 4: TOPICS */}
        {activeTab === "topics" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center md:text-left space-y-1">
              <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
                Discussion Forum & Resources
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm sm:text-base max-w-xl">
                Read community guides, business ideas, agriculture tips, mental
                health support, and leadership articles.
              </p>
            </div>
            <TopicHub />
          </div>
        )}

        {/* TAB 5: REGISTER */}
        {activeTab === "register" && (
          <div className="space-y-8 animate-fadeIn max-w-2xl mx-auto">
            <div className="text-center space-y-1">
              <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
                Join Rongai Youth Hub
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm sm:text-base">
                Create your account to unlock the full potential of your talent,
                find local jobs, and connect with peers.
              </p>
            </div>
            <YouthRegistrationForm />
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="mt-auto bg-zinc-100 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-900/60 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-extrabold text-sm">
                  R
                </div>
                <span className="font-extrabold text-base tracking-tight text-zinc-900 dark:text-zinc-100">
                  Rongai Youth Hub
                </span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                An initiative dedicated to empowering youth in Menengai West,
                Visoi, Mosop, Solai, and Rongai Wards through technology,
                agriculture, sports, and creative arts.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-4">
                Platform Sections
              </h4>
              <ul className="space-y-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                <li>
                  <button
                    onClick={() => navigateToTab("home")}
                    className="hover:text-emerald-500 transition-colors bg-transparent border-none cursor-pointer"
                  >
                    Home & Gallery
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateToTab("opportunities")}
                    className="hover:text-emerald-500 transition-colors bg-transparent border-none cursor-pointer"
                  >
                    Opportunity Board
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateToTab("talents")}
                    className="hover:text-emerald-500 transition-colors bg-transparent border-none cursor-pointer"
                  >
                    Talent Grid
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateToTab("topics")}
                    className="hover:text-emerald-500 transition-colors bg-transparent border-none cursor-pointer"
                  >
                    Discussion Forum
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-4">
                Support & Contact
              </h4>
              <ul className="space-y-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                <li className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  Rongai Town Hub, Nakuru
                </li>
                <li>Email: info@rongaiyouthhub.go.ke</li>
                <li>Phone: +254 712 345 678</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-4">
                Connect with Us
              </h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-900 flex items-center justify-center text-zinc-500 hover:text-emerald-500 dark:hover:text-emerald-450 transition-colors"
                  aria-label="Twitter"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-900 flex items-center justify-center text-zinc-500 hover:text-emerald-500 dark:hover:text-emerald-450 transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-900 flex items-center justify-center text-zinc-500 hover:text-emerald-500 dark:hover:text-emerald-450 transition-colors"
                  aria-label="YouTube"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.52 3.5 12 3.5 12 3.5s-7.52 0-9.388.555A3.003 3.003 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.48 20.5 12 20.5 12 20.5s7.52 0 9.388-.555a3.003 3.003 0 0 0 2.11-2.108C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-900/60 text-center text-[10px] font-semibold text-zinc-400 dark:text-zinc-500">
            © {new Date().getFullYear()} Rongai Youth Hub. All rights reserved.
            Designed to empower Kenyan youth.
          </div>
        </div>
      </footer>
    </div>
  );
}
