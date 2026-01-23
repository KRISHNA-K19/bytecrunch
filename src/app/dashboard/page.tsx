"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  email?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await fetch("/api/auth/user");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          router.push("/sign-in");
        }
      } catch {
        router.push("/sign-in");
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, [router]);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await fetch("/api/auth/sign-out", { method: "POST" });
      // Clear session and redirect
      setTimeout(() => {
        window.location.href = "/sign-in";
      }, 500);
    } catch {
      console.error("Sign out error");
      setSigningOut(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-30"></div>

        <div className="relative z-10">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
            <p className="text-white text-lg font-medium">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-30"></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-20"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        {/* Header Card */}
        <div className="mb-8 group">
          <div className="bg-gradient-to-br from-white/95 to-slate-50/95 rounded-3xl shadow-2xl border border-slate-200/50 hover:border-blue-300 transition-all duration-300 p-8 backdrop-blur-xl">
            <div className="flex justify-between items-start mb-8">
              <div className="flex-1">
                <div className="inline-block mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-3">
                  <span className="text-3xl">🎯</span>
                </div>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
                  Dashboard
                </h1>
                <p className="text-slate-600 text-lg">Welcome back, enjoy your experience</p>
              </div>
              <button
                onClick={handleSignOut}
                disabled={signingOut}
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-slate-400 disabled:to-slate-400 text-white font-bold px-8 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center gap-2 whitespace-nowrap"
              >
                {signingOut ? (
                  <>
                    <span className="inline-block animate-spin">⏳</span>
                    Signing out...
                  </>
                ) : (
                  <>
                    <span>Sign Out</span>
                    <span className="text-xl">→</span>
                  </>
                )}
              </button>
            </div>

            {/* User Info Section */}
            <div className="border-t border-slate-200 pt-8">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Email Card */}
                <div className="md:col-span-2">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200/50 hover:border-blue-300 transition-all duration-300">
                    <p className="text-sm font-semibold text-blue-900 mb-3 flex items-center gap-2">
                      <span className="text-lg">✉️</span>
                      Logged in as
                    </p>
                    <p className="text-2xl font-bold text-slate-900 break-all">{user?.email}</p>
                    <p className="text-xs text-blue-700 mt-3">Your account is secure and verified</p>
                  </div>
                </div>

                {/* Status Card */}
                <div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200/50 hover:border-green-300 transition-all duration-300">
                    <p className="text-sm font-semibold text-green-900 mb-3 flex items-center gap-2">
                      <span className="text-lg">✓</span>
                      Status
                    </p>
                    <p className="text-xl font-bold text-green-700">Authenticated</p>
                    <div className="mt-3 w-full h-2 bg-green-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 w-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="mt-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-300/30 rounded-2xl p-6">
              <p className="text-blue-950 text-base leading-relaxed flex items-start gap-3">
                <span className="text-2xl mt-1">🔒</span>
                <span>
                  <span className="font-bold">Authentication is working perfectly!</span>
                  <br />
                  <span className="text-sm text-slate-600">Your session is secure and protected. All data is encrypted and stored safely in Supabase.</span>
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: "🚀", title: "Fast Performance", desc: "Lightning-fast experience" },
            { icon: "🔐", title: "Secure", desc: "Enterprise-grade security" },
            { icon: "✨", title: "Modern Design", desc: "Beautiful & responsive UI" },
          ].map((feature, i) => (
            <div
              key={i}
              className="group bg-gradient-to-br from-white/90 to-slate-50/90 rounded-2xl shadow-lg border border-slate-200/50 hover:border-blue-300 hover:shadow-2xl transition-all duration-300 p-6 backdrop-blur-xl hover:scale-105 transform"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-sm">{feature.desc}</p>
              <div className="mt-4 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
