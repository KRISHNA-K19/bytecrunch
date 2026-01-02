import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row md:justify-between">
        <div className="flex items-start gap-4">
          <Logo />
        </div>

        <div className="mt-6 md:mt-0 flex gap-6 text-sm text-slate-600">
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
          <a href="https://vercel.com/" target="_blank" rel="noreferrer">Hosted on Vercel</a>
        </div>
      </div>

      <div className="border-t bg-slate-50 text-slate-600 text-sm py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-between">
          <div>© {new Date().getFullYear()} ByteCrunch. All rights reserved.</div>
          <div>Designed for Data-first Enterprises</div>
        </div>
      </div>
    </footer>
  );
}
