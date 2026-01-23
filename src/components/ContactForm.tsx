"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/lib/motion";

type FormData = { name: string; email: string; message: string };

export default function ContactForm() {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const { toast } = useToast();
  const [status, setStatus] = React.useState<"idle"|"sending"|"sent">("idle");

  async function onSubmit(data: FormData) {
    setStatus("sending");
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Failed to send');

      setStatus('sent');
      reset();
      toast({ title: 'Message sent', description: 'Thanks — we will reach out shortly.' });
      setTimeout(() => setStatus('idle'), 3500);
    } catch (err) {
      console.error(err);
      setStatus('idle');
      toast({ title: 'Unable to send', description: 'Please try again later.' });
    }
  }

  return (
    <Reveal>
      <div className="group relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500 -z-10"></div>
        <div className="bg-gradient-to-br from-white/5 to-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-blue-400/50 rounded-2xl p-8 transition-all duration-300">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name Field */}
            <div className="group/field">
              <label className="block text-sm font-semibold text-white mb-3 group-focus-within/field:text-blue-300 transition-colors">Full Name</label>
              <input 
                {...register("name")} 
                required 
                placeholder="Your name"
                className="w-full px-5 py-3 bg-slate-50/5 border-2 border-slate-600/30 rounded-xl focus:bg-slate-50/10 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-white placeholder-slate-500" 
              />
            </div>

            {/* Email Field */}
            <div className="group/field">
              <label className="block text-sm font-semibold text-white mb-3 group-focus-within/field:text-blue-300 transition-colors">Email Address</label>
              <input 
                {...register("email")} 
                type="email" 
                required 
                placeholder="you@example.com"
                className="w-full px-5 py-3 bg-slate-50/5 border-2 border-slate-600/30 rounded-xl focus:bg-slate-50/10 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-white placeholder-slate-500" 
              />
            </div>

            {/* Message Field */}
            <div className="group/field">
              <label className="block text-sm font-semibold text-white mb-3 group-focus-within/field:text-blue-300 transition-colors">Message</label>
              <textarea 
                {...register("message")} 
                required 
                rows={5} 
                placeholder="Tell us about your project..."
                className="w-full px-5 py-3 bg-slate-50/5 border-2 border-slate-600/30 rounded-xl focus:bg-slate-50/10 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-white placeholder-slate-500 resize-none" 
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === "sending" || status === "sent"}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-slate-400 disabled:to-slate-400 text-white font-bold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {status === "sending" ? (
                  <>
                    <span className="inline-block animate-spin">⏳</span>
                    Sending...
                  </>
                ) : status === "sent" ? (
                  <>
                    <span>✓</span>
                    Message Sent!
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </>
                )}
              </span>
            </button>
          </form>
        </div>
      </div>
    </Reveal>
  );
}
