import Link from "next/link";

export default function NavMenu(){
  return (
    <nav className="hidden md:flex gap-6 items-center">
      <Link href="/about" className="text-sm font-medium text-slate-700 hover:text-slate-900">About</Link>
      <Link href="/services" className="text-sm font-medium text-slate-700 hover:text-slate-900">Services</Link>
      <Link href="/contact" className="text-sm font-medium text-slate-700 hover:text-slate-900">Contact</Link>
      <a className="text-sm" href="https://bitscrunch.com/" target="_blank" rel="noreferrer">Original</a>
    </nav>
  )
}
