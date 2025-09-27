import { Outlet, Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-800">
      <Header />
      <main className="container py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="border-b bg-white">
      <div className="container py-3 flex items-center justify-between">
        <a
          href="https://dgt.skillindiadigital.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 sm:gap-6 cursor-pointer select-none"
          aria-label="Open DGT Skill India Digital portal"
        >
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F7b62219f85094ba596362913367a520f%2F377a5bb37587448883ff7961ccd6bf8f?format=webp&width=800"
            alt="Ministry of Skill Development and Entrepreneurship"
            className="h-8 sm:h-10 w-auto"
            loading="eager"
          />
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F7b62219f85094ba596362913367a520f%2F21004c533fc741398a8891150e94da27?format=webp&width=800"
            alt="Skill India"
            className="h-8 sm:h-10 w-auto"
          />
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F7b62219f85094ba596362913367a520f%2F217df751507c4a17a35ca802eb4f085f?format=webp&width=800"
            alt="Government Emblem"
            className="h-7 sm:h-9 w-auto"
          />
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F7b62219f85094ba596362913367a520f%2F3aaf6e1fd5c94c3080b5c1d25b699537?format=webp&width=800"
            alt="DGT / ITI"
            className="h-8 sm:h-10 w-auto"
          />
        </a>
        <nav className="hidden sm:flex items-center gap-6 text-sm">
          <Link className={cn("text-slate-600 hover:text-slate-900")} to="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-12 border-t bg-white/60">
      <div className="container py-6 text-xs text-slate-600 space-y-2">
        <p>
          Note: Minimum pass marks for theoretical paper - 33%; for Practical and Formative assessment - 60%.
        </p>
        <p>
          Directorate General of Training (DGT) is recognised as awarding body by NCVET. Trade Theory (Professional Knowledge) includes Engineering Drawing and Workshop Calculation & Science for Engineering Trades; and Workshop Calculation & Science for Draughtsman Group of Trades.
        </p>
      </div>
    </footer>
  );
}
