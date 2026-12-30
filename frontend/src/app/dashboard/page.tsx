"use client";
import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import GlassCard from "@/components/GlassCard";
import Waveform from "@/components/Waveform";
import { 
  PhoneCall, 
  TrendingUp, 
  Clock, 
  Smile, 
  UserSquare2,
  Calendar,
  Building
} from "lucide-react";

export default function DashboardHome() {
  const [activeCalls, setActiveCalls] = useState(12);
  const [successRate, setSuccessRate] = useState(94.2);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCalls((prev) => {
        const change = Math.floor(Math.random() * 3) - 1;
        return Math.max(1, prev + change);
      });
      setSuccessRate((prev) => {
        const change = (Math.random() * 0.4 - 0.2);
        return parseFloat((prev + change).toFixed(1));
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const recentCalls = [
    { customer: "+1 (555) 304-9182", agent: "Aria", language: "English", duration: "2m 14s", status: "Completed", sentiment: "positive" },
    { customer: "+91 98480 22338", agent: "Kavya", language: "Telugu", duration: "4m 5s", status: "Completed", sentiment: "positive" },
    { customer: "+91 80234 56789", agent: "Amit", language: "Hindi", duration: "1m 30s", status: "Completed", sentiment: "neutral" },
    { customer: "+1 (555) 492-0192", agent: "Aria", language: "English", duration: "3m 12s", status: "Completed", sentiment: "negative" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <GlassCard className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 flex items-center justify-center text-brand-blue">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Active Calls</span>
              <span className="text-2xl font-black text-slate-800">{activeCalls}</span>
              <span className="block text-[10px] text-brand-teal font-semibold mt-0.5">↑ 3 in last 2m</span>
            </div>
          </GlassCard>

          <GlassCard className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-teal/10 flex items-center justify-center text-[#00A896]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Avg Call Duration</span>
              <span className="text-2xl font-black text-slate-800">2m 45s</span>
              <span className="block text-[10px] text-slate-400 mt-0.5">Optimal response rate</span>
            </div>
          </GlassCard>

          <GlassCard className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-violet/10 flex items-center justify-center text-brand-violet">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Leads Qualified</span>
              <span className="text-2xl font-black text-slate-800">184</span>
              <span className="block text-[10px] text-brand-teal font-semibold mt-0.5">↑ 14% this week</span>
            </div>
          </GlassCard>

          <GlassCard className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-[#FFC857]">
              <Smile className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Success Rate</span>
              <span className="text-2xl font-black text-slate-800">{successRate}%</span>
              <span className="block text-[10px] text-slate-400 mt-0.5">Positive agent outcomes</span>
            </div>
          </GlassCard>
        </div>

        {/* Dynamic Waveform & Call Monitor overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Waveform card */}
          <GlassCard className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Live Voice Streams Energy</h3>
                <p className="text-[10px] text-slate-400">Aggregated real-time voice oscillations</p>
              </div>
              <span className="text-[10px] font-semibold text-brand-blue bg-brand-blue/5 px-2.5 py-1 rounded-full">
                12 Channels Active
              </span>
            </div>
            <div className="h-24 bg-slate-50 border border-slate-100 rounded-xl p-3">
              <Waveform isPlaying={true} color="#6A5CFF" height={70} barCount={48} />
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Silence Ratio</span>
                <span className="text-base font-bold text-slate-700">14%</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Overlap Ratio</span>
                <span className="text-base font-bold text-slate-700">4%</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Interrupt Ratio</span>
                <span className="text-base font-bold text-slate-700">1.8%</span>
              </div>
            </div>
          </GlassCard>

          {/* Active Agents list */}
          <GlassCard className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800">AI Agents Status</h3>
            <div className="space-y-3">
              {[
                { name: "Aria", language: "English", calls: 8, status: "Active" },
                { name: "Kavya", language: "Telugu", calls: 3, status: "Active" },
                { name: "Amit", language: "Hindi", calls: 1, status: "Active" },
                { name: "Siddharth", language: "Tamil", calls: 0, status: "Standby" }
              ].map((agent, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs text-slate-600">
                      {agent.name[0]}
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-slate-700">{agent.name}</span>
                      <span className="block text-[9px] text-slate-400">{agent.language}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs font-bold text-slate-600">{agent.calls} calls</span>
                    <span className={`text-[8px] font-bold ${agent.status === "Active" ? "text-[#00A896]" : "text-slate-400"}`}>
                      ● {agent.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Recent Calls log table */}
        <GlassCard className="space-y-4">
          <h3 className="text-sm font-bold text-slate-800">Recent Completed Conversations</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="pb-3 font-semibold">Customer</th>
                  <th className="pb-3 font-semibold">Agent</th>
                  <th className="pb-3 font-semibold">Language</th>
                  <th className="pb-3 font-semibold">Duration</th>
                  <th className="pb-3 font-semibold">Sentiment</th>
                  <th className="pb-3 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/50">
                {recentCalls.map((call, idx) => (
                  <tr key={idx} className="text-slate-600 hover:bg-slate-50/50">
                    <td className="py-3.5 font-medium">{call.customer}</td>
                    <td className="py-3.5">{call.agent}</td>
                    <td className="py-3.5">{call.language}</td>
                    <td className="py-3.5">{call.duration}</td>
                    <td className="py-3.5">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        call.sentiment === "positive" ? "bg-emerald-50 text-emerald-600" :
                        call.sentiment === "negative" ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-600"
                      }`}>
                        {call.sentiment}
                      </span>
                    </td>
                    <td className="py-3.5 text-right font-semibold text-slate-700">{call.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

      </div>
    </DashboardLayout>
  );
}
