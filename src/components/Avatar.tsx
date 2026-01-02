// Simple inline Avatar component showing initials with a colored circle
export default function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const classes = {
    sm: "h-8 w-8 text-sm",
    md: "h-12 w-12 text-base",
    lg: "h-16 w-16 text-lg",
  }[size];

  const colors = ["bg-sky-500", "bg-emerald-500", "bg-indigo-500", "bg-rose-500", "bg-yellow-500", "bg-pink-500"];
  const sum = name.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  const bg = colors[sum % colors.length];

  return (
    <div className={`flex items-center justify-center ${classes} rounded-full ${bg} text-white font-semibold shadow-sm ring-1 ring-white/20` } aria-hidden>
      {initials}
    </div>
  );
} 
