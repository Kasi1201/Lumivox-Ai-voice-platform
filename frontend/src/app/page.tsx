"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Check, 
  ChevronRight, 
  Activity, 
  MessageSquare, 
  Calendar, 
  ShieldCheck, 
  Languages, 
  TrendingUp,
  ArrowRight
} from "lucide-react";
import CursorEffects from "@/components/CursorEffects";
import LumivoxOrb from "@/components/LumivoxOrb";
import Waveform from "@/components/Waveform";

export default function LandingPage() {
  const [activeCalls, setActiveCalls] = useState(142);
  const [qualifiedLeads, setQualifiedLeads] = useState(684);
  const [totalCalls, setTotalCalls] = useState(2847);
  const [isScrolled, setIsScrolled] = useState(false);
  const [demoStep, setDemoStep] = useState(0);

  // Live counter simulations
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCalls((prev) => prev + Math.floor(Math.random() * 5) - 2);
      setQualifiedLeads((prev) => prev + (Math.random() > 0.6 ? 1 : 0));
      setTotalCalls((prev) => prev + Math.floor(Math.random() * 2));
    }, 3000);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const features = [
    {
      icon: MessageSquare,
      title: "Contextual Intelligence",
      description: "Our AI understands intent across multi-turn conversations, remembers context, and adapts its approach in real-time based on caller sentiment.",
      tag: "NLP + Memory"
    },
    {
      icon: Calendar,
      title: "Autonomous Scheduling",
      description: "Qualify leads, check availability, and book appointments directly into your CRM — zero human involvement, zero friction.",
      tag: "Calendar Sync"
    },
    {
      icon: TrendingUp,
      title: "Lead Qualification",
      description: "Every inbound call scored against your criteria. Hot leads routed instantly to your team. Cold leads nurtured automatically.",
      tag: "CRM Integration"
    },
    {
      icon: Languages,
      title: "Multilingual by Default",
      description: "Deploy voice agents speaking Telugu, Hindi, Tamil, Kannada, Malayalam, and English with native fluency and cultural nuance.",
      tag: "6 Languages Supported"
    },
    {
      icon: ShieldCheck,
      title: "Enterprise Security",
      description: "SOC 2 Type II, HIPAA, and GDPR compliant. All voice data encrypted in transit and at rest. Private deployment available.",
      tag: "SOC 2 · HIPAA"
    },
    {
      icon: Activity,
      title: "Real-Time Analytics",
      description: "Live dashboards with sentiment analysis, conversion tracking, agent performance, and revenue attribution — updated every second.",
      tag: "Live Insights"
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#0a0a14] relative font-sans">
      <CursorEffects />

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 flex items-center justify-between transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100" 
          : "bg-white/70 backdrop-blur-md border-b border-[#0057B8]/10"
      }`}>
        <div className="logo text-xl md:text-2xl font-black font-title tracking-tight">
          Lumi<span className="bg-gradient-to-r from-brand-blue via-brand-teal to-brand-turquoise bg-clip-text text-transparent">vox</span>
        </div>
        <ul className="hidden md:flex items-center gap-8 list-none">
          <li><Link href="#features" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors">Features</Link></li>
          <li><Link href="#dashboard" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors">Dashboard</Link></li>
          <li><Link href="#call-monitor" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors">Call Monitor</Link></li>
          <li><Link href="#pricing" className="text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors">Pricing</Link></li>
        </ul>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-xs md:text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors">
            Login
          </Link>
          <Link href="/dashboard" className="bg-gradient-to-r from-brand-blue to-brand-teal text-white border-none px-5 py-2.5 rounded-full text-xs md:text-sm font-bold shadow-lg shadow-brand-blue/25 hover:shadow-brand-blue/40 transition-all hover:-translate-y-0.5">
            Start Free Trial
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen relative flex items-center justify-center pt-24 md:pt-32 pb-16 px-6 md:px-12 overflow-hidden bg-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-[600px] h-[600px] -top-40 -left-40 bg-radial from-[#0057B8]/5 to-transparent rounded-full filter blur-[80px]" />
          <div className="absolute w-[500px] h-[500px] -bottom-32 -right-32 bg-radial from-[#00A896]/5 to-transparent rounded-full filter blur-[80px]" />
        </div>

        {/* Left Floating Cards (Desktop only) */}
        <div className="hidden xl:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col gap-6 z-20 pointer-events-none">
          <div className="glass-panel rounded-2xl p-5 shadow-glass min-w-[210px] animate-bounce" style={{ animationDuration: "5s" }}>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Calls Today</div>
            <div className="text-2xl font-extrabold bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent">
              {totalCalls.toLocaleString()}
            </div>
            <div className="text-[11px] text-[#00A896] font-semibold mt-1">↑ 23% vs yesterday</div>
          </div>
          <div className="glass-panel rounded-2xl p-5 shadow-glass min-w-[210px] animate-bounce" style={{ animationDuration: "7s" }}>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Satisfaction</div>
            <div className="text-2xl font-extrabold bg-gradient-to-r from-brand-violet to-brand-blue bg-clip-text text-transparent">
              98.4%
            </div>
            <div className="text-[11px] text-slate-500 mt-1">CSAT Score</div>
          </div>
          <div className="glass-panel rounded-2xl p-5 shadow-glass min-w-[210px] animate-bounce" style={{ animationDuration: "6s" }}>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Revenue Saved</div>
            <div className="text-2xl font-extrabold bg-gradient-to-r from-brand-blue to-brand-turquoise bg-clip-text text-transparent">
              $1.2M
            </div>
            <div className="text-[11px] text-slate-500 mt-1">This month</div>
          </div>
        </div>

        <div className="max-w-[1240px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-blue/20 bg-white shadow-sm text-xs font-bold text-brand-blue">
              <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
              AI Voice Agents — Enterprise Ready
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] text-slate-900">
              The Future<br />of Business<br />
              <span className="bg-gradient-to-r from-brand-blue via-brand-teal to-brand-turquoise bg-clip-text text-transparent">
                Conversations
              </span>
            </h1>
            <p className="text-lg text-slate-600 max-w-[520px] leading-relaxed">
              Enterprise-grade AI voice agents that answer, qualify, schedule, support, and grow your business 24/7 — in English, Telugu, Hindi, Tamil, Kannada, and Malayalam.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/dashboard" className="bg-gradient-to-r from-brand-blue to-brand-teal text-white font-bold px-8 py-4 rounded-full text-sm shadow-xl shadow-brand-blue/20 hover:shadow-brand-blue/35 transition-all hover:-translate-y-0.5">
                Start for Free
              </Link>
              <Link href="/demo" className="bg-white border-2 border-brand-blue/20 hover:border-brand-blue/50 text-brand-blue font-bold px-8 py-4 rounded-full text-sm transition-all hover:-translate-y-0.5">
                Watch Demo
              </Link>
            </div>

            {/* Trust logos */}
            <div className="pt-8 border-t border-slate-100 space-y-3">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Trusted by</div>
              <div className="flex flex-wrap gap-x-8 gap-y-2 items-center text-sm font-bold text-slate-300">
                <span className="hover:text-slate-400 transition-colors">Accenture</span>
                <span className="hover:text-slate-400 transition-colors">Salesforce</span>
                <span className="hover:text-slate-400 transition-colors">Deloitte</span>
                <span className="hover:text-slate-400 transition-colors">HubSpot</span>
              </div>
            </div>
          </div>

          {/* 3D Orb Graphic */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative flex-shrink-0 bg-radial from-brand-blue/5 to-transparent rounded-full p-4">
              <LumivoxOrb size={380} amplitude={0.12} />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-24 border-y border-slate-100 bg-white" id="features">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <div className="text-xs font-bold text-brand-blue uppercase tracking-widest">By the Numbers</div>
            <h2 className="text-4xl font-extrabold tracking-tight">
              Results that speak <span className="bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent">for themselves</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0.5 bg-slate-200/50 rounded-3xl overflow-hidden shadow-sm">
            <div className="bg-white p-8 text-center space-y-1">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent">99.7%</div>
              <div className="text-xs font-medium text-slate-500">Uptime Guaranteed</div>
            </div>
            <div className="bg-white p-8 text-center space-y-1">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-brand-teal to-brand-turquoise bg-clip-text text-transparent">2.1s</div>
              <div className="text-xs font-medium text-slate-500">Avg. Response Latency</div>
            </div>
            <div className="bg-white p-8 text-center space-y-1">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-brand-blue to-brand-violet bg-clip-text text-transparent">50M+</div>
              <div className="text-xs font-medium text-slate-500">Conversations Handled</div>
            </div>
            <div className="bg-white p-8 text-center space-y-1">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-brand-violet to-brand-gold bg-clip-text text-transparent">4.9★</div>
              <div className="text-xs font-medium text-slate-500">Customer CSAT Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-24 bg-slate-50/70">
        <div className="max-w-[1240px] mx-auto px-6 space-y-12">
          <div className="space-y-4 max-w-xl">
            <div className="text-xs font-bold text-brand-blue uppercase tracking-widest">Platform Capabilities</div>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
              Everything your business voice needs
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Lumivox agents don't just answer calls. They understand context, adapt to tone, and close outcomes — autonomously.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feat, index) => {
              const Icon = feat.icon;
              return (
                <div key={index} className="bg-white border border-slate-100 rounded-3xl p-8 space-y-6 hover:shadow-lg transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-teal flex items-center justify-center text-white shadow-md shadow-brand-blue/10">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900">{feat.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{feat.description}</p>
                  </div>
                  <span className="inline-block text-[10px] font-bold text-brand-blue bg-brand-blue/5 px-3 py-1 rounded-full">
                    {feat.tag}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DASHBOARD PREVIEW */}
      <section className="py-24 bg-white" id="dashboard">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <div className="text-xs font-bold text-brand-blue uppercase tracking-widest">Live Dashboard</div>
            <h2 className="text-4xl font-extrabold tracking-tight">
              Command center for <span className="bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent font-black">every conversation</span>
            </h2>
            <p className="text-slate-500 text-xs max-w-md mx-auto">
              Monitor every call, track every outcome, and optimize every agent — all from a single glass panel.
            </p>
          </div>

          {/* Interactive dashboard mock */}
          <div className="glass-panel border border-slate-200/60 rounded-[32px] p-6 md:p-8 shadow-glass bg-white/70">
            <div className="flex justify-between items-center mb-8">
              <span className="text-sm font-bold text-slate-800">Operations Overview</span>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#00A896]">
                <span className="w-2 h-2 rounded-full bg-[#00A896] animate-pulse" />
                Live · Updated just now
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Calls</div>
                <div className="text-2xl font-black text-slate-800">{activeCalls}</div>
                <div className="text-[10px] text-[#00A896] font-semibold mt-1">↑ 18 in last 5m</div>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Avg Handle Time</div>
                <div className="text-2xl font-black text-slate-800">3:42</div>
                <div className="text-[10px] text-[#00A896] font-semibold mt-1">↓ 12s vs avg</div>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Qualified Leads</div>
                <div className="text-2xl font-black text-slate-800">{qualifiedLeads}</div>
                <div className="text-[10px] text-[#00A896] font-semibold mt-1">↑ 31% today</div>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Revenue Impact</div>
                <div className="text-2xl font-black text-slate-800">$48.2K</div>
                <div className="text-[10px] text-brand-blue font-semibold mt-1">↑ pipeline value</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-slate-50 border border-slate-100 rounded-2xl p-6">
                <div className="text-xs font-bold text-slate-800 mb-6">Call Volume — Last 12 Hours</div>
                {/* SVG mock graph */}
                <div className="h-32 w-full flex items-end justify-between gap-2">
                  {[32, 45, 28, 15, 38, 56, 78, 92, 85, 64, 72, 94].map((h, i) => (
                    <div 
                      key={i} 
                      className="bg-gradient-to-t from-brand-blue to-brand-teal w-full rounded-t-md hover:opacity-100 transition-opacity"
                      style={{ height: `${h}%`, opacity: i === 11 ? 1.0 : 0.6 }}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 mt-2">
                  <span>12 AM</span>
                  <span>6 AM</span>
                  <span>12 PM</span>
                  <span>Now</span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 space-y-4">
                <div className="text-xs font-bold text-slate-800">Live Activity Feed</div>
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00A896]" />
                    <span className="text-[11px] text-slate-600 flex-1">New lead qualified — Tier A</span>
                    <span className="text-[10px] text-slate-400">just now</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-blue" />
                    <span className="text-[11px] text-slate-600 flex-1">Call completed · 5:12</span>
                    <span className="text-[10px] text-slate-400">1m ago</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-violet" />
                    <span className="text-[11px] text-slate-600 flex-1">Appointment booked</span>
                    <span className="text-[10px] text-slate-400">2m ago</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-turquoise" />
                    <span className="text-[11px] text-slate-600 flex-1">Sentiment: Positive (94%)</span>
                    <span className="text-[10px] text-slate-400">3m ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALL MONITOR CARD */}
      <section className="py-24 bg-slate-50/70" id="call-monitor">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <div className="text-xs font-bold text-brand-blue uppercase tracking-widest">Call Intelligence</div>
            <h2 className="text-4xl font-extrabold tracking-tight">
              Every word, every signal, <span className="bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent">in real-time</span>
            </h2>
            <p className="text-slate-500 text-xs max-w-sm mx-auto">
              Watch your AI agents work. Live transcription, sentiment mapping, and energy visualization.
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-100 to-[#f0f8ff] border border-slate-200/60 rounded-[32px] p-6 md:p-10 shadow-glass">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-blue to-brand-teal flex items-center justify-center text-white font-bold">
                  A
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800">Lumivox Agent — Aria</h3>
                  <p className="text-xs text-slate-500">Enterprise Sales · Inbound Lead · +1 (555) 049-2817</p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 self-start md:self-center px-4 py-2 rounded-full bg-white border border-[#00A896]/20 text-xs font-bold text-[#00A896]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00A896] animate-pulse" />
                In Call · 4:18
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-6">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Live Voice Waveform</span>
                <div className="h-16">
                  <Waveform isPlaying={true} color="#6A5CFF" height={60} barCount={40} />
                </div>
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Voice Energy Meter</span>
                  {[
                    { label: "Energy", val: 72, color: "bg-brand-blue" },
                    { label: "Confidence", val: 89, color: "bg-brand-teal" },
                    { label: "Positivity", val: 84, color: "bg-brand-turquoise" },
                    { label: "Interest", val: 91, color: "bg-brand-violet" }
                  ].map((bar, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span className="w-20 font-medium text-slate-500">{bar.label}</span>
                      <div className="flex-1 h-2 bg-slate-100 rounded-full mx-4 overflow-hidden">
                        <div className={`h-full ${bar.color} rounded-full`} style={{ width: `${bar.val}%` }} />
                      </div>
                      <span className="w-8 text-right font-bold text-slate-700">{bar.val}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">Live Transcript</span>
                  <div className="space-y-3.5 max-h-[180px] overflow-y-auto pr-2">
                    <div className="text-xs">
                      <span className="font-bold text-brand-blue uppercase mr-2">Aria</span>
                      <span className="text-slate-600">Thanks for calling Lumivox. I'm Aria, your AI assistant. How can I help you?</span>
                    </div>
                    <div className="text-xs">
                      <span className="font-bold text-[#00A896] uppercase mr-2">Caller</span>
                      <span className="text-slate-600">Hi Aria, we're looking for an enterprise voice solution for 200 agents. Can you walk me through pricing?</span>
                    </div>
                    <div className="text-xs">
                      <span className="font-bold text-brand-blue uppercase mr-2">Aria</span>
                      <span className="text-slate-600">Absolutely. 200 seats puts you in our Enterprise tier. Let me pull together the package for your team...</span>
                    </div>
                    <div className="text-xs">
                      <span className="font-bold text-[#00A896] uppercase mr-2">Caller</span>
                      <span className="text-slate-600">That sounds great. What's the setup timeline typically?</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-4 bg-brand-blue/5 border-l-4 border-brand-blue rounded-xl space-y-1">
                  <div className="text-[10px] font-bold text-brand-blue uppercase">🤖 AI Agent Insight</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    High-value prospect. Enterprise deal likely. Recommend scheduling follow-up with Account Executive. Lead score: <strong>94/100</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <div className="text-xs font-bold text-brand-blue uppercase tracking-widest">Customer Stories</div>
            <h2 className="text-4xl font-extrabold tracking-tight">
              Teams that moved <span className="bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent">at the speed of voice</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-8 space-y-6">
              <div className="text-4xl font-extrabold bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent">"</div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Lumivox replaced three full-time SDRs for inbound qualification. Our cost per qualified lead dropped 78% in the first month. It's not replacing people — it's replacing bottlenecks.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold text-xs">SR</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Sarah Rowe</h4>
                  <p className="text-[10px] text-slate-400">VP Sales, CloudScale Inc.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-8 space-y-6">
              <div className="text-4xl font-extrabold bg-gradient-to-r from-brand-teal to-brand-turquoise bg-clip-text text-transparent">"</div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We deployed Lumivox across 14 international markets simultaneously. The multilingual capability is genuinely impressive. Callers can't tell they're speaking to an AI — and they don't need to.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00A896] flex items-center justify-center text-white font-bold text-xs">MK</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Marcus Kim</h4>
                  <p className="text-[10px] text-slate-400">CTO, GlobalReach Group</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-8 space-y-6">
              <div className="text-4xl font-extrabold bg-gradient-to-r from-brand-violet to-brand-blue bg-clip-text text-transparent">"</div>
              <p className="text-sm text-slate-600 leading-relaxed">
                The analytics alone pay for the platform. We discovered our best closing window is 9–11am on Tuesdays from the sentiment data. We restructured our entire team schedule around that insight.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-violet flex items-center justify-center text-white font-bold text-xs">AL</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Anjali Loren</h4>
                  <p className="text-[10px] text-slate-400">Head of Revenue, Finova</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-24 bg-white" id="pricing">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <div className="text-xs font-bold text-brand-blue uppercase tracking-widest">Pricing</div>
            <h2 className="text-4xl font-extrabold tracking-tight">
              Transparent. <span className="bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent">No surprises.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] mx-auto">
            <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-2">Starter</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-800">$299</span>
                  <span className="text-xs text-slate-400">/mo</span>
                </div>
                <p className="text-xs text-slate-500 my-4">Perfect for growing teams ready to automate their first voice channel.</p>
                <div className="border-t border-slate-100 my-6" />
                <ul className="space-y-3 text-xs text-slate-600">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-teal" /> Up to 1,000 calls/mo</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-teal" /> 5 concurrent agents</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-teal" /> CRM integration</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-teal" /> Basic analytics</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-teal" /> Email support</li>
                </ul>
              </div>
              <Link href="/dashboard" className="mt-8 w-full py-3 rounded-full text-xs font-bold border-2 border-brand-blue/20 hover:border-brand-blue/60 text-brand-blue text-center block transition-all">
                Get Started
              </Link>
            </div>

            <div className="bg-gradient-to-br from-brand-blue to-brand-teal text-white rounded-3xl p-8 flex flex-col justify-between shadow-xl shadow-brand-blue/20 scale-105">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/80">Growth</span>
                  <span className="bg-white/20 text-white text-[9px] font-bold px-2.5 py-1 rounded-full">MOST POPULAR</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black">$899</span>
                  <span className="text-xs text-white/70">/mo</span>
                </div>
                <p className="text-xs text-white/80 my-4">For revenue teams that run 24/7. Unlimited scaling, priority support.</p>
                <div className="border-t border-white/20 my-6" />
                <ul className="space-y-3 text-xs text-white/95">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Up to 10,000 calls/mo</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4" /> 50 concurrent agents</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4" /> All integrations</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Live call monitoring</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Priority 24/7 support</li>
                </ul>
              </div>
              <Link href="/dashboard" className="mt-8 w-full py-3 rounded-full text-xs font-bold bg-white text-brand-blue hover:bg-white/90 text-center block transition-all">
                Start Free Trial
              </Link>
            </div>

            <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Enterprise</div>
                <div className="text-3xl font-black text-slate-800">Custom</div>
                <p className="text-xs text-slate-500 my-4">Dedicated infrastructure, SLAs, HIPAA/SOC 2, private deployment.</p>
                <div className="border-t border-slate-100 my-6" />
                <ul className="space-y-3 text-xs text-slate-600">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-teal" /> Unlimited calls</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-teal" /> Unlimited agents</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-teal" /> Private cloud option</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-teal" /> HIPAA + SOC 2</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-teal" /> Dedicated CSM</li>
                </ul>
              </div>
              <Link href="/demo" className="mt-8 w-full py-3 rounded-full text-xs font-bold border-2 border-brand-blue/20 hover:border-brand-blue/60 text-brand-blue text-center block transition-all">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-gradient-to-r from-brand-blue via-brand-teal to-brand-violet text-white py-24 text-center px-6 relative overflow-hidden">
        <div className="relative z-10 max-w-[600px] mx-auto space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-white/70">Ready to Deploy</span>
          <h2 className="text-4xl md:text-5xl font-black leading-tight">
            Your agents never sleep.<br />Neither do your results.
          </h2>
          <p className="text-sm text-white/80 max-w-sm mx-auto">
            Join 1,200+ businesses running enterprise-grade AI voice agents with Lumivox. First 14 days free.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/dashboard" className="bg-white text-brand-blue font-bold px-8 py-3.5 rounded-full text-xs hover:shadow-lg transition-all">
              Start Free Trial
            </Link>
            <Link href="/demo" className="bg-transparent border border-white/40 hover:border-white text-white font-bold px-8 py-3.5 rounded-full text-xs transition-all">
              Schedule a Demo
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050510] text-white py-16 px-6 md:px-12 border-t border-slate-900">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          <div className="md:col-span-2 space-y-4">
            <div className="logo text-xl font-black font-title">
              Lumi<span className="bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent">vox</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-[260px]">
              Enterprise AI voice agents for businesses that can't afford to miss a call — or a lead.
            </p>
          </div>
          {[
            {
              title: "Product",
              links: ["Features", "Dashboard", "Call Monitor", "Integrations", "Security"]
            },
            {
              title: "Company",
              links: ["About Us", "Blog", "Careers", "Press", "Contact"]
            },
            {
              title: "Legal",
              links: ["Privacy Policy", "Terms of Service", "HIPAA", "SOC 2 Report"]
            }
          ].map((col, i) => (
            <div key={i} className="space-y-3">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{col.title}</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                {col.links.map((link, j) => (
                  <li key={j}><Link href="#" className="hover:text-brand-turquoise transition-colors">{link}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-[1240px] mx-auto pt-8 border-t border-slate-900/60 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <div>© 2026 Lumivox Inc. All rights reserved.</div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-brand-turquoise">Twitter</Link>
            <Link href="#" className="hover:text-brand-turquoise">LinkedIn</Link>
            <Link href="#" className="hover:text-brand-turquoise">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
