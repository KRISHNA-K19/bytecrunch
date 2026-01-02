import React from "react";

export default function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <div className={"flex items-center gap-3 " + className}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <rect width="24" height="24" rx="6" fill="#0ea5e9" />
        <path d="M6 15L10 9L14 15" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div>
        <div className="text-slate-900 font-semibold">ByteCrunch</div>
        <div className="text-xs text-slate-500 -mt-0.5">Data Engineering & Analytics</div>
      </div>
    </div>
  );
}
