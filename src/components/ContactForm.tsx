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
      <div className="rounded-lg border p-6 bg-white shadow-sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Name</label>
            <input {...register("name")} required className="mt-1 block w-full rounded-md border px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input {...register("email")} type="email" required className="mt-1 block w-full rounded-md border px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Message</label>
            <textarea {...register("message")} required rows={4} className="mt-1 block w-full rounded-md border px-3 py-2 resize-y" />
          </div>

          <div className="flex items-center justify-between">
            <Button type="submit">{status === "sending" ? "Sending…" : "Send message"}</Button>
          </div>
        </form>
      </div>
    </Reveal>
  );
}
