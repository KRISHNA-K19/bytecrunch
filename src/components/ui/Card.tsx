import { Hoverable } from "@/lib/motion";

export default function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <Hoverable className={`rounded-lg border p-6 bg-white shadow-sm ${className}`}>
      {children}
    </Hoverable>
  );
}
