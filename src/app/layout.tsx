import "../styles/globals.css";
import { ReactNode } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ClientToaster from "../components/ClientToaster";

export const metadata = {
  title: 'ByteCrunch - Data Engineering & Analytics',
  description: 'ByteCrunch — enterprise-grade data engineering, streaming, and analytics solutions.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-white text-slate-900">
        <div className="min-h-screen flex flex-col">
          <Header />

          <main className="flex-1">
            {children}
          </main>

          <Footer />

          {/* Global toast container */}
          <div id="toaster-root" className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center p-6">
            <div className="pointer-events-auto">
              {/* ClientToaster is a small client wrapper for the shadcn Toaster */}
              {/* @ts-ignore Server component: ClientToaster is client-only */}
              <ClientToaster />
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
