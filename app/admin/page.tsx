"use client";
import React, { useEffect, useState, useMemo } from 'react';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, 
  DropdownMenuLabel, DropdownMenuTrigger, DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { 
  BarChart3, MoreHorizontal, CheckCircle2, 
  Clock, AlertCircle, Search, Download, LogOut, Loader2
} from "lucide-react";
import { getLiveComplaints, updateComplaintStatus } from "@/app/admin/actions";
import { cn } from "@/lib/utils"; // Assuming you have the standard shadcn util

export default function AdminComplaintsPage({ onLogout }: { onLogout: () => void }) {
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // FETCH LIVE DATA
  const loadData = async () => {
    const data = await getLiveComplaints();
    setComplaints(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  // REAL-TIME SEARCH FILTERING
  const filteredComplaints = useMemo(() => {
    return complaints.filter(c => 
      c.user?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.title?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, complaints]);

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    await updateComplaintStatus(id, newStatus);
    loadData(); // Refresh list
  };

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      {/* 1. SIDEBAR */}
      <aside className="hidden lg:flex w-64 flex-col border-r bg-white p-6 gap-8 sticky top-0 h-screen">
        <div className="flex items-center gap-3 px-2">
          <div className="h-9 w-9 bg-[#003893] rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <ShieldCheck className="text-white" size={20} />
          </div>
          <span className="font-black text-[#003893] tracking-tighter text-xl uppercase">TKM Admin</span>
        </div>
        
        <nav className="flex-1 space-y-1">
          <Button variant="secondary" className="w-full justify-start gap-3 font-bold bg-blue-50 text-[#003893]">
            <BarChart3 size={18}/> Overview
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-slate-500 hover:text-[#003893]">
            <Clock size={18}/> Pending ({complaints.filter(c => c.status === 'PENDING').length})
          </Button>
        </nav>

        <Button 
          variant="ghost" 
          onClick={onLogout} 
          className="justify-start gap-3 text-red-500 hover:bg-red-50 hover:text-red-600 font-bold mt-auto"
        >
          <LogOut size={18}/> Sign Out
        </Button>
      </aside>

      {/* 2. MAIN CONTENT */}
      <main className="flex-1">
        <header className="h-20 border-b bg-white/80 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between px-8">
          <div className="flex items-center bg-slate-100 rounded-xl px-4 py-2 w-full max-w-md border border-transparent focus-within:border-blue-200 transition-all">
            <Search size={18} className="text-slate-400 mr-2" />
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or category..." 
              className="bg-transparent border-none outline-none text-sm w-full font-medium" 
            />
          </div>
          <div className="flex items-center gap-4">
             <Badge className="bg-green-50 text-green-600 border-green-100 rounded-lg px-3 py-1 font-bold text-[10px]">
               LIVE SYSTEM
             </Badge>
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-[1400px] mx-auto">
          {/* DYNAMIC STATS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard 
              title="Active Tickets" 
              value={complaints.filter(c => c.status !== 'RESOLVED').length.toString()} 
              change="Require Attention" 
              icon={<Clock className="text-blue-500" />} 
            />
            <StatCard 
              title="Resolved" 
              value={complaints.filter(c => c.status === 'RESOLVED').length.toString()} 
              change="Total Completed" 
              icon={<CheckCircle2 className="text-green-500" />} 
            />
            <StatCard 
              title="Waste Management" 
              value={complaints.filter(c => c.category === 'waste').length.toString()} 
              change="Most reported" 
              icon={<AlertCircle className="text-orange-500" />} 
            />
            <StatCard 
              title="System Uptime" 
              value="99.9%" 
              change="Status: Operational" 
              icon={<BarChart3 className="text-purple-500" />} 
            />
          </div>

          {/* COMPLAINTS TABLE */}
          <Card className="border-none shadow-xl shadow-slate-200/50 overflow-hidden rounded-3xl">
            <CardHeader className="bg-white border-b p-6">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-black text-slate-800">Grievance Registry</CardTitle>
                  <p className="text-sm text-slate-500 font-medium">Monitoring Tarakeshwar Ward Activity</p>
                </div>
                <Button variant="outline" className="rounded-xl font-bold gap-2">
                  <Download size={16} /> Export CSV
                </Button>
              </div>
            </CardHeader>
            
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-bold py-4">Citizen Information</TableHead>
                  <TableHead className="font-bold">Ward</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                  <TableHead className="font-bold">Reported Date</TableHead>
                  <TableHead className="text-right font-bold pr-8">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="bg-white">
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-20">
                      <div className="flex flex-col items-center gap-3">
                        <Loader2 className="animate-spin text-blue-600" size={32} />
                        <span className="font-bold text-slate-400">Syncing with Prisma...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : filteredComplaints.map((item) => (
                  <TableRow key={item.id} className="group hover:bg-slate-50/80 transition-all border-b-slate-50">
                    <TableCell className="py-4">
                      <div className="flex flex-col">
                        <span className="font-black text-slate-800 text-base">{item.user?.name || "Anonymous"}</span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-blue-50 text-blue-600 rounded">
                            {item.category}
                          </span>
                          <span className="text-xs text-slate-400 italic">"{item.title}"</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="rounded-md border-slate-200 font-bold">
                        Ward {item.ward}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={item.status} />
                    </TableCell>
                    <TableCell className="text-slate-500 font-medium tabular-nums">
                      {new Date(item.createdAt).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-full hover:bg-white hover:shadow-md transition-all">
                            <MoreHorizontal size={20} className="text-slate-400" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56 rounded-xl p-2">
                          <DropdownMenuLabel className="text-xs text-slate-400 uppercase">Update Status</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleStatusUpdate(item.id, 'PENDING')} className="rounded-lg">
                            Set as Pending
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusUpdate(item.id, 'IN_PROGRESS')} className="rounded-lg">
                            Mark In Progress
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => handleStatusUpdate(item.id, 'RESOLVED')}
                            className="text-green-600 font-bold rounded-lg focus:bg-green-50"
                          >
                            Mark as Resolved
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {!loading && filteredComplaints.length === 0 && (
              <div className="text-center py-20 text-slate-400 font-medium italic">
                No reports found matching your search.
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function StatusBadge({ status }: { status: string }) {
  const styles: any = {
    PENDING: "bg-orange-50 text-orange-600 border-orange-100",
    IN_PROGRESS: "bg-blue-50 text-blue-600 border-blue-100",
    RESOLVED: "bg-green-50 text-green-600 border-green-100"
  };

  return (
    <Badge className={cn("rounded-full px-3 py-1 font-bold border", styles[status] || "bg-slate-50 text-slate-500")}>
      {status.replace('_', ' ')}
    </Badge>
  );
}

function StatCard({ title, value, change, icon }: { title: string, value: string, change: string, icon: React.ReactNode }) {
  return (
    <Card className="border-none shadow-lg shadow-slate-200/50 rounded-[2rem] hover:scale-[1.02] transition-transform">
      <CardContent className="p-7">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 bg-slate-50 rounded-2xl">{icon}</div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded">
            {change}
          </span>
        </div>
        <div>
          <p className="text-sm text-slate-500 font-bold uppercase tracking-tight">{title}</p>
          <p className="text-4xl font-black text-slate-900 mt-1">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

// Simple internal icon
function ShieldCheck({ size, className }: { size: number, className: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} height={size} 
      viewBox="0 0 24 24" fill="none" 
      stroke="currentColor" strokeWidth="2" 
      strokeLinecap="round" strokeLinejoin="round" 
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}