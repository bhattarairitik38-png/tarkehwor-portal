"use client";
import React, { useState } from 'react';
import { Fingerprint, Loader2, Mail, Lock, User, ShieldCheck } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { authenticate } from "@/app/auth/actions";

interface AuthProps {
  // Updated: Now accepts the full user object to satisfy the session state
  onAuthSuccess: (user: { id: string; role: string; name: string; email: string }) => void;
}

export default function AuthPage({ onAuthSuccess }: AuthProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const result = await authenticate(Object.fromEntries(formData), mode);

    if (result.success) {
        console.log(result)
      // Pass the complete user data back to Home
      onAuthSuccess({
        id: result.id!,
        role: result.role!,
        name: result.name!,
        email: result.email || ""
      });
    } else {
      setError(result.error || "Authentication failed");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md shadow-2xl border-none rounded-3xl overflow-hidden">
        <div className="h-2 bg-[#003893]" />
        <CardHeader className="text-center pt-8">
          <div className="mx-auto w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 text-[#003893]">
            <Fingerprint size={28} />
          </div>
          <CardTitle className="text-2xl font-black italic uppercase tracking-tighter">
            {mode === 'login' ? 'Citizen Login' : 'Register'}
          </CardTitle>
          <CardDescription>Tarkeshwor Digital Municipality Portal</CardDescription>
        </CardHeader>
        <CardContent className="p-8 pt-0">
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div className="space-y-2">
                <Label>Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-slate-400" size={18} />
                  <Input name="name" placeholder="Full Name" className="pl-10 h-12" required />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <Label>Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-slate-400" size={18} />
                <Input name="email" type="email" placeholder="email@example.com" className="pl-10 h-12" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
                <Input name="password" type="password" placeholder="••••••••" className="pl-10 h-12" required />
              </div>
            </div>

            {error && <p className="text-red-500 text-xs font-bold text-center italic">{error}</p>}

            <Button type="submit" disabled={loading} className="w-full h-12 bg-[#003893] text-lg font-bold">
              {loading ? <Loader2 className="animate-spin" /> : mode === 'login' ? 'Sign In' : 'Create Account'}
            </Button>
          </form>
          <button 
            type="button"
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')} 
            className="w-full mt-6 text-sm text-slate-500 font-medium"
          >
            {mode === 'login' ? "New here? Create account" : "Have an account? Login"}
          </button>
        </CardContent>
        <div className="bg-slate-50 p-4 border-t text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
          <ShieldCheck size={12} /> Secure Gov Link
        </div>
      </Card>
    </div>
  );
}