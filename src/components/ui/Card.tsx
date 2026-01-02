export default function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-lg border p-6 bg-white shadow-sm ${className}`}>
      {children}
    </div>
  );
}
