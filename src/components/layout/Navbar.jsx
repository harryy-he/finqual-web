import { Link } from 'react-router-dom';
import LogoMark from '../shared/LogoMark';
import DocsDropdown from '../shared/DocsDropdown';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950 text-white p-4 flex justify-between items-center font-sans shadow-lg">
      <div className="flex items-center space-x-3">
        <Link to="/" className="flex items-center space-x-3">
          <LogoMark />
          <div className="text-xl font-semibold tracking-tight text-white">Finqual</div>
        </Link>
      </div>
      <div className="flex justify-center items-center space-x-6 text-white font-medium text-base">
        <Link to="/" className="hover:text-blue-400 transition px-2">
          Home
        </Link>
        <span className="border-l border-slate-700 h-5" />
        <DocsDropdown />
        <span className="border-l border-slate-700 h-5" />
        <Link to="/pricing" className="hover:text-blue-400 transition px-2">
          Pricing
        </Link>
        <span className="border-l border-slate-700 h-5" />
        <Link to="/gallery" className="hover:text-blue-400 transition px-2">
          Gallery
        </Link>
      </div>
      <div className="w-12" />
    </nav>
  );
}
