"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthPage from '@/components/Authpage';
import TarkeshworProPortal from '@/components/portal';

export default function Home() {
  const [session, setSession] = useState<{ id: string; role: string; name: string; email: string } | null>(null);
  const router = useRouter();

  // Handle Login/Register Success
 const handleAuthSuccess = (userData: { id: string; role: string; name: string; email: string }) => {
  // This line saves WHATEVER is in userData to the browser
  localStorage.setItem("tarkeshwor-user", JSON.stringify(userData));
  setSession(userData);
};

  // Logout Logic
  const handleLogout = () => {
    localStorage.removeItem("tarkeshwor-user");
    setSession(null);
    router.push("/");
  };

  if (!session) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }
  if (session.role === "ADMIN") {
    router.push("/admin");
    return null; // Prevent rendering the portal while redirecting
  }
  if(session.role=="CITIZEN"){
    router.push("/report");
    return null;
  }

 
}