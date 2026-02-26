"use client";

import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Trash2, Droplets, Lightbulb, Construction, 
  MapPin, Camera, Send, CheckCircle2, 
  LineSquiggle, Loader2, ArrowLeft
} from "lucide-react";
import { cn } from "@/lib/utils";
import { submitReport } from "@/app/report/actions";

const categories = [
  { id: 'waste', label: 'Waste', icon: Trash2, color: 'text-orange-600' },
  { id: 'road', label: 'Roads', icon: LineSquiggle, color: 'text-blue-600' },
  { id: 'water', label: 'Water', icon: Droplets, color: 'text-cyan-600' },
  { id: 'light', label: 'Lights', icon: Lightbulb, color: 'text-yellow-600' },
  { id: 'infra', label: 'Illegal Build', icon: Construction, color: 'text-red-600' },
];

export default function EliteReportPage({ userId, onBack }: { userId: string; onBack: () => void }) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [formData, setFormData] = useState({ category: '', title: '', ward: '', desc: '' });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    const result = await submitReport({ ...formData, userId });
    
    if (result.success) {
      setIsDone(true);
    } else {
      alert("Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  if (isDone) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <Card className="max-w-md w-full p-10 text-center shadow-2xl rounded-3xl animate-in zoom-in duration-300">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-2xl font-black mb-2 tracking-tighter">REPORT FILED!</h2>
          <p className="text-slate-500 mb-8">Ward officers have been notified. You can track status in your dashboard.</p>
          <Button onClick={onBack} className="w-full h-12 bg-[#003893] rounded-xl font-bold">Return to Portal</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-[#003893] text-white pt-12 pb-24 px-4 text-center relative">
        <button onClick={onBack} className="absolute left-6 top-12 p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-black mb-2">Help Improve Tarkeshwor</h1>
        <p className="text-blue-100 opacity-80 text-sm font-medium">Step {step} of 3: {step === 1 ? 'Category' : step === 2 ? 'Location' : 'Finalize'}</p>
        <div className="max-w-xs mx-auto mt-6">
          <Progress value={(step / 3) * 100} className="h-1.5 bg-blue-900" />
        </div>
      </div>

      <div className="max-w-2xl mx-auto -mt-12 px-4">
        <Card className="shadow-2xl border-none rounded-[2rem] overflow-hidden">
          <CardContent className="p-8">
            
            {/* STEP 1 */}
            {step === 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 animate-in slide-in-from-right duration-300">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { setFormData({...formData, category: cat.id}); nextStep(); }}
                    className={cn(
                      "flex flex-col items-center p-6 rounded-2xl border-2 transition-all group",
                      formData.category === cat.id ? "border-[#003893] bg-blue-50" : "border-slate-100 hover:border-slate-200"
                    )}
                  >
                    <cat.icon className={cn("h-8 w-8 mb-3 group-hover:scale-110 transition-transform", cat.color)} />
                    <span className="font-bold text-sm text-slate-700">{cat.label}</span>
                  </button>
                ))}
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-6 animate-in slide-in-from-right duration-300">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Issue Title</Label>
                    <Input 
                      placeholder="Short title of the problem" 
                      className="text-lg h-14 border-slate-200 focus:ring-[#003893] rounded-xl"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Ward</Label>
                      <select 
                        className="w-full h-14 rounded-xl border border-slate-200 px-3 bg-white"
                        onChange={(e) => setFormData({...formData, ward: e.target.value})}
                        value={formData.ward}
                      >
                        <option value="">Select</option>
                        {[...Array(11)].map((_, i) => <option key={i+1} value={i+1}>Ward {i+1}</option>)}
                      </select>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Action</Label>
                        <Button variant="outline" className="w-full h-14 rounded-xl border-blue-100 text-[#003893] gap-2">
                            <MapPin size={16} /> Locate
                        </Button>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" onClick={prevStep} className="flex-1 h-12">Back</Button>
                  <Button onClick={nextStep} disabled={!formData.title || !formData.ward} className="flex-[2] h-12 bg-[#003893]">Continue</Button>
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="space-y-6 animate-in slide-in-from-right duration-300">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Description</Label>
                  <Textarea 
                    placeholder="Tell us more details..." 
                    className="min-h-[120px] bg-slate-50 border-none rounded-xl p-4"
                    onChange={(e) => setFormData({...formData, desc: e.target.value})}
                  />
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" onClick={prevStep} className="flex-1 h-12">Back</Button>
                  <Button 
                    onClick={handleFinalSubmit} 
                    disabled={isSubmitting} 
                    className="flex-[2] h-12 bg-green-600 hover:bg-green-700 gap-2 font-bold"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" /> : <>Submit Report <Send size={18} /></>}
                  </Button>
                </div>
              </div>
            )}

          </CardContent>
        </Card>
      </div>
    </div>
  );
}