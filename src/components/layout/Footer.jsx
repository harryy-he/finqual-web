import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm py-6 mt-12 border-t border-slate-800 px-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left */}
        <p>© {new Date().getFullYear()} Finqual. All rights reserved.</p>

        {/* Center */}
        <div className="flex items-center gap-2 text-slate-400 text-base">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 8l9 6 9-6M4 6h16a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"
            />
          </svg>
          <span>finqual.app@gmail.com</span>
        </div>

        {/* Right */}
        <div className="flex flex-col items-center sm:items-end gap-2">
          {/* Top row */}
          <div className="space-x-4">
            <Link to="/" className="hover:text-white transition">
              Home
            </Link>
            <Link to="/docs" className="hover:text-white transition">
              Docs
            </Link>
            <Link to="/pricing" className="hover:text-white transition">
              Pricing
            </Link>
          </div>

          {/* Bottom row */}
          <div className="space-x-4 text-slate-500 text-xs">
            <Link to="/terms" className="hover:text-white transition">
              Terms
            </Link>
            <Link to="/privacy" className="hover:text-white transition">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
