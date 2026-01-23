"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [requiresConfirmation, setRequiresConfirmation] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate inputs
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/auth/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let data;
      try {
        data = await res.json();
      } catch {
        console.error("Invalid JSON response from server");
        setError("Server error: Invalid response. Please try again.");
        setLoading(false);
        return;
      }

      if (!res.ok) {
        const errorMessage = data.error || data.message || "Sign-up failed";
        console.error("API Error:", errorMessage, data);
        setError(errorMessage);
        return;
      }

      // Check if email confirmation is required
      if (data.message && data.message.includes("Check your email")) {
        setSuccess(true);
        setRequiresConfirmation(true);
        return;
      }

      setSuccess(true);
      // Wait for cookies to be set before redirecting
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1000);
    } catch (err) {
      console.error("Sign-up error:", err);
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-30 animation-delay-2000"></div>

      <div className="w-full max-w-md z-10">
        <div className="relative">
          {/* Gradient border effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500 -z-10"></div>
          
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl shadow-2xl p-8 backdrop-blur-xl border border-slate-100 hover:border-blue-200 transition-all duration-300">
            {/* Header */}
            <div className="mb-8">
              <div className="inline-block mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl font-bold">✨</span>
                </div>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent mb-2">
                Create Account
              </h1>
              <p className="text-slate-600 font-medium">Join us and start exploring amazing features</p>
            </div>

            {/* Error state */}
            {error && (
              <div className="bg-red-50/80 border-l-4 border-red-500 text-red-700 px-5 py-4 rounded-lg mb-6 animate-in slide-in-from-top fade-in duration-300">
                <p className="font-medium">⚠️ {error}</p>
              </div>
            )}

            {/* Success state */}
            {success && (
              <div className="bg-green-50/80 border-l-4 border-green-500 text-green-700 px-5 py-4 rounded-lg mb-6 animate-in slide-in-from-top fade-in duration-300">
                <p className="font-medium">
                  {requiresConfirmation 
                    ? "✓ Account created! Check your email to confirm your account." 
                    : "✓ Account created! Redirecting..."}
                </p>
              </div>
            )}

            <form onSubmit={handleSignUp} className="space-y-5">
              {/* Email Field */}
              <div className="relative group">
                <label className="block text-sm font-semibold text-slate-900 mb-3 group-focus-within:text-blue-600 transition-colors">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-5 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-slate-900 placeholder-slate-400"
                    required
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                    ✉️
                  </span>
                </div>
              </div>

              {/* Password Field */}
              <div className="relative group">
                <label className="block text-sm font-semibold text-slate-900 mb-3 group-focus-within:text-blue-600 transition-colors">
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-5 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-slate-900 placeholder-slate-400"
                    required
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                    🔐
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2">Use a strong password with mix of letters, numbers, and symbols</p>
              </div>

              {/* Sign Up Button */}
              <button
                type="submit"
                disabled={loading || success}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-slate-400 disabled:to-slate-400 text-white font-bold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95 mt-6 relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <span className="inline-block animate-spin">⏳</span>
                      Creating account...
                    </>
                  ) : success ? (
                    <>
                      <span>✓</span>
                      Account Created!
                    </>
                  ) : (
                    <>
                      <span>Create Account</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-7">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-gradient-to-br from-white to-slate-50 text-slate-600">Or</span>
              </div>
            </div>

            {/* Sign In Link */}
            <p className="text-center text-slate-600 text-sm">
              Already have an account?{" "}
              <Link 
                href="/sign-in" 
                className="text-blue-600 hover:text-blue-700 font-bold underline-offset-2 hover:underline inline-flex items-center gap-1 transition-all"
              >
                Sign In <span>→</span>
              </Link>
            </p>

            {/* Footer note */}
            <p className="text-xs text-slate-500 text-center mt-6">
              By signing up, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
