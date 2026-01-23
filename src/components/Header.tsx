"use client";

import Link from "next/link";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/lib/motion";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/75 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Logo />
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Reveal>
            <nav className="flex gap-6 items-center">
              <Link href="/about" className="text-sm font-medium text-slate-700 hover:text-slate-900">About</Link>
              <Link href="/services" className="text-sm font-medium text-slate-700 hover:text-slate-900">Services</Link>
              <Link href="/contact" className="text-sm font-medium text-slate-700 hover:text-slate-900">Contact</Link>
              <a className="text-sm" href="https://bitscrunch.com/" target="_blank" rel="noreferrer">Original</a>
            </nav>

            <Link href="/contact"><Button className="gloss-btn">Get in touch</Button></Link>
          </Reveal>
        </div>

        <div className="md:hidden">
          <Link href="/contact">
            <Button className="gloss-btn">Contact</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
