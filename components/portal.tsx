"use client";

import React, { useState } from 'react';
import { 
  Phone, Menu, Search, FileText, Landmark, Scale, MapPin, 
  ChevronRight, Megaphone, LogOut, User, Bell, Activity, 
  CheckCircle, Clock, ArrowUpRight
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

interface PortalProps {
  user: { name: string; email: string };
  onReportClick: () => void;
  onLogout: () => void;
}

export default function TarkeshworProPortal({ user, onReportClick, onLogout }: PortalProps) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-[#f1f5f9] font-sans selection:bg-blue-100">
      
      {/* 1. ULTRA-THIN UTILITY BAR */}
      <div className="bg-[#002868] text-white/90 py-1.5 px-6 text-[10px] font-bold flex justify-between items-center tracking-widest uppercase border-b border-white/10">
        <div className="flex gap-4 items-center">
          <span className="flex items-center gap-1.5"><Phone size={10} className="text-blue-400" /> Police: 100</span>
          <span className="flex items-center gap-1.5"><Activity size={10} className="text-red-400" /> Ambulance: 102</span>
        </div>
        <div className="hidden sm:flex gap-6 items-center">
          <span className="hover:text-white cursor-pointer transition">Official Gazette</span>
          <span className="hover:text-white cursor-pointer transition">Ward Map</span>
        </div>
      </div>

      {/* 2. GLASS-MORPHISM HEADER */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <nav className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-[#003893] p-2 rounded-lg">
              <Landmark className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-lg font-black text-[#003893] leading-none tracking-tighter">TARKESHWOR</h1>
              <p className="text-[9px] font-bold text-red-600 uppercase tracking-tighter">Municipal Government</p>
            </div>
          </div>
          
          <div className="hidden lg:flex flex-1 max-w-md mx-12">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <Input 
                placeholder="Search services (e.g., 'Tax', 'Birth')" 
                className="w-full bg-slate-100 border-none rounded-full pl-10 h-10 text-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={onReportClick} className="hidden md:flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-full font-bold text-xs hover:bg-red-100 transition">
              <Megaphone size={14} /> Report Issue
            </button>
            <div className="h-9 w-9 bg-[#003893] text-white rounded-full flex items-center justify-center font-bold text-sm shadow-inner relative group cursor-pointer">
{user?.name?.charAt(0) || "U"}
              <div className="absolute top-10 right-0 w-48 bg-white shadow-2xl rounded-xl border p-2 hidden group-hover:block animate-in fade-in slide-in-from-top-2">
                <p className="px-3 py-2 text-xs font-bold text-slate-400 uppercase">Account</p>
                <button className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50 rounded-lg flex items-center gap-2"><User size={14}/> Profile</button>
                <button onClick={onLogout} className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2"><LogOut size={14}/> Logout</button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* 3. HERO WITH SEARCH OVERLAY */}
      <section className="relative h-[450px] flex items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[#001b44]">
          <img 
            src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
            alt="Cityscape"
          />
        </div>
        <div className="relative z-20 max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-700">
          <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 mb-6 backdrop-blur-md px-4 py-1">Digital Municipality Initiative</Badge>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tighter mb-6">
            Everything you need, <br /><span className="text-blue-400">all in one place.</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" onClick={onReportClick} className="bg-red-600 hover:bg-red-700 h-14 px-8 text-lg font-black rounded-2xl shadow-xl shadow-red-900/20">
              Submit Grievance
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 h-14 px-8 text-lg font-bold rounded-2xl backdrop-blur-md">
              Citizen Charter
            </Button>
          </div>
        </div>
      </section>

      {/* 4. LIVE STATS BAR */}
      <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-30">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Services Live', val: '42+', icon: <CheckCircle className="text-green-500" /> },
            { label: 'Issues Resolved', val: '1,284', icon: <Activity className="text-blue-500" /> },
            { label: 'Avg. Response', val: '24hrs', icon: <Clock className="text-orange-500" /> },
            { label: 'Active Projects', val: '18', icon: <MapPin className="text-purple-500" /> },
          ].map((s, i) => (
            <Card key={i} className="border-none shadow-xl bg-white/95 backdrop-blur-md rounded-2xl">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="p-3 bg-slate-50 rounded-xl">{s.icon}</div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{s.label}</p>
                  <p className="text-xl font-black text-slate-800">{s.val}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* 5. SERVICE GRID */}
      <section className="max-w-7xl mx-auto py-24 px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Popular Services</h3>
            <p className="text-slate-500 font-medium">Fast-track your municipal requirements.</p>
          </div>
          <Button variant="ghost" className="text-blue-600 font-bold">View All Services <ArrowUpRight size={16} className="ml-1" /></Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Vital Registration', icon: <FileText size={32} />, color: 'text-blue-600', bg: 'bg-blue-100/50', desc: 'Register birth, death, marriage, and migration certificates digitally.' },
            { title: 'Taxation Portal', icon: <Landmark size={32} />, color: 'text-red-600', bg: 'bg-red-100/50', desc: 'Pay land, property, and business taxes without visiting the office.' },
            { title: 'E-Sifaarish', icon: <Scale size={32} />, color: 'text-green-600', bg: 'bg-green-100/50', desc: 'Request official ward-level recommendations and legal documents.' },
          ].map((service, idx) => (
            <Card key={idx} className="group p-8 border-none shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 rounded-[2.5rem] bg-white cursor-pointer">
              <div className={`${service.bg} ${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h4 className="text-2xl font-black mb-3 group-hover:text-blue-600 transition-colors">{service.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">{service.desc}</p>
              <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-slate-400 group-hover:text-blue-600 transition-colors">
                Apply Now <ChevronRight size={14} />
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. WARD CONTACT FOOTER */}
      <footer className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h4 className="text-lg font-black mb-2 tracking-tighter">Tarkeshwor Municipality</h4>
            <p className="text-slate-400 text-sm">Bagmati Province, Nepal</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="border-white/10 hover:bg-white/5 text-xs h-10 px-6 font-bold">Privacy Policy</Button>
            <Button variant="outline" className="border-white/10 hover:bg-white/5 text-xs h-10 px-6 font-bold">Contact Ward 1-11</Button>
          </div>
        </div>
      </footer>
    </div>
  );
}