"use client";

import EliteReportPage from "@/components/EliteReportPage";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ReportPage() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = () => {
      try {
        const savedUserStr = localStorage.getItem("tarkeshwor-user");
        
        if (!savedUserStr) {
          router.push("/");
          return;
        }

        const savedUser = JSON.parse(savedUserStr);
        
        if (savedUser && savedUser.id) {
          setUserId(savedUser.id);
        } else {
          router.push("/");
        }
      } catch (error) {
        console.error("Auth sync error:", error);
        router.push("/");
      }
    };

    checkAuth();

    // Optional: Listen for storage changes from other tabs
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, [router]);

  // Loading state while verifying
  if (!userId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 border-4 border-[#003893] border-t-transparent rounded-full animate-spin" />
          <p className="font-bold text-[#003893] animate-pulse">Verifying Session...</p>
        </div>
      </div>
    );
  }

  return (
    <EliteReportPage 
      userId={userId} 
      onBack={() => router.push("/")} 
    />
  );
}