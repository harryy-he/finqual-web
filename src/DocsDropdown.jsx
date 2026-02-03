import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function DocsDropdown() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const location = useLocation();

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Close on outside click + ESC
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onMouseDown = (e) => {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onMouseDown);
    };
  }, []);

  const menuItem =
    "block w-full text-left px-3 py-2 rounded-md text-sm text-slate-200 hover:bg-slate-800/70 hover:text-white transition";

  return (
    <div ref={wrapperRef} className="relative group">
      {/* Trigger */}
      <button
        type="button"
        className="hover:text-blue-400 transition px-2 font-medium text-base inline-flex items-center gap-1"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)} // tap/click support
      >
        Docs
        <svg
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Menu
          - desktop: opens on hover via group-hover
          - mobile/click: opens when `open` is true
          - add a small top padding to eliminate hover gaps
      */}
      <div
        role="menu"
        aria-label="Docs"
        className={[
          "absolute left-0 z-50",
          "pt-2", // removes gap between button and menu
          "w-56",
          "transition",
          // hidden by default
          "opacity-0 pointer-events-none translate-y-1",
          // show on hover (desktop)
          "group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0",
          // show when clicked open (mobile)
          open ? "opacity-100 pointer-events-auto translate-y-0" : "",
        ].join(" ")}
      >
        <div className="rounded-xl border border-slate-800 bg-slate-950 shadow-lg p-2">
          <Link to="/docs" role="menuitem" className={menuItem}>
            <div className="text-white font-medium">API Documentation</div>
            <div className="text-xs text-slate-400 mt-0.5">Endpoints, parameters, responses</div>
          </Link>

          <Link to="/googlesheets" role="menuitem" className={menuItem}>
            <div className="text-white font-medium">Spreadsheet Connector</div>
            <div className="text-xs text-slate-400 mt-0.5">Formulas, setup, examples</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
