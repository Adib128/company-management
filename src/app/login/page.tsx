"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // For now, bypass actual auth to allow UI testing since anon key is missing
    // const { error } = await supabase.auth.signInWithPassword({ email, password });
    
    // Simulating login delay
    setTimeout(() => {
      router.push("/");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-sm border border-gray-100">
        <div className="flex flex-col items-center mb-10">
          <h1 className="text-4xl font-bold tracking-wider text-gray-900 mb-1">SOIL</h1>
          <p className="text-xs text-gray-400 tracking-widest font-medium">CONSTRUCTION • FITOUT</p>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">تسجيل الدخول</h2>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">البريد الإلكتروني</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all text-left"
              dir="ltr"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">كلمة المرور</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all text-left"
              dir="ltr"
              required
            />
          </div>

          <div className="flex items-center justify-between pb-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500" />
              <span className="text-sm text-gray-600">تذكرني</span>
            </label>
            <a href="#" className="text-sm text-green-600 font-medium hover:text-green-700">نسيت كلمة المرور؟</a>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-xl transition-all active:scale-[0.98] disabled:opacity-70"
          >
            {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
          </button>
        </form>
      </div>
    </div>
  );
}
