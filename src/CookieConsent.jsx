import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "cookieConsent";

export default function CookieConsent({ onAccept, onReject }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (!consent) setShow(true);
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setShow(false);
    onAccept?.();
  };

  const reject = () => {
    localStorage.setItem(STORAGE_KEY, "rejected");
    setShow(false);
    onReject?.();
  };

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-4 z-[9999] px-4">
      <div className="mx-auto max-w-4xl rounded-2xl bg-neutral-900 border border-neutral-800 shadow-2xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        
        {/* Left: icon + text */}
        <div className="flex gap-4">
          <svg
            className="w-10 h-10 text-blue-400 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeWidth="1.5"
              d="M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>

          <div className="text-sm text-neutral-300 leading-relaxed">
            <div className="font-medium text-white mb-1">
              Cookies & Privacy
            </div>
            We use cookies to understand usage and improve the product.{" "}
            <Link
              to="/privacy"
              className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
            >
              Learn more
            </Link>
            .
          </div>
        </div>

        {/* Right: actions */}
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={reject}
            className="flex-1 sm:flex-none rounded-xl border border-neutral-700 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800 transition"
          >
            Reject
          </button>
          <button
            onClick={accept}
            className="flex-1 sm:flex-none rounded-xl bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-400 transition"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}