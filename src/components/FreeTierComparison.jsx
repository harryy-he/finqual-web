import React from 'react';
import { Link } from 'react-router-dom';

function FreeTierComparison() {
  return (
    <div className="max-w-6xl mx-auto mt-24">
      <h2 className="text-3xl font-semibold text-white mb-3 text-center">
        Get the Edge Other Free APIs Don’t Offer
      </h2>
      <p className="text-slate-400 text-center mb-12 text-base leading-relaxed">
        Go beyond fundamentals. See what executives and institutions are doing.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full table-fixed text-center text-xs border-separate border-spacing-0">

          <thead>
            <tr>
              <th className="p-4 w-1/4"></th>

              <th className="p-4 border border-slate-700 bg-slate-800 text-slate-300 w-1/4 transition-all duration-300 hover:bg-slate-700">
                <div className="text-lg font-semibold">Finqual</div>
              </th>

              <th className="p-4 border border-slate-700 bg-slate-800 text-slate-300 w-1/4 transition-all duration-300 hover:bg-slate-700">
                <div className="text-lg font-semibold">FMP</div>
              </th>

              <th className="p-4 border border-slate-700 bg-slate-800 text-slate-300 w-1/4 transition-all duration-300 hover:bg-slate-700">
                <div className="text-lg font-semibold">AlphaVantage</div>
              </th>
            </tr>
          </thead>

          <tbody className="text-slate-300">

            {/* Smart Money Signals First */}
            <tr className="group border-t border-slate-800">
              <td className="p-4 text-left w-1/4">
                <div className="font-semibold text-white">Executive buying & selling</div>
                <div className="text-xs text-slate-500 mt-1">
                  See when insiders put real money on the line
                </div>
              </td>
              <td className="p-4 border border-slate-700 text-emerald-500 text-sm w-1/4 transition-all">
                ✓
              </td>
              <td className="p-4 border border-slate-700 text-red-400 text-sm w-1/4">✗</td>
              <td className="p-4 border border-slate-700 text-red-400 text-sm w-1/4">✗</td>
            </tr>

            <tr className="group border-t border-slate-800 bg-slate-900/40">
              <td className="p-4 text-left w-1/4">
                <div className="font-semibold text-white">Institutional holdings (13F)</div>
                <div className="text-xs text-slate-500 mt-1">
                  Track hedge funds & major investors
                </div>
              </td>
              <td className="p-4 border border-slate-700 text-emerald-500 text-sm w-1/4 transition-all">
                ✓
              </td>
              <td className="p-4 border border-slate-700 text-red-400 text-sm w-1/4">✗</td>
              <td className="p-4 border border-slate-700 text-red-400 text-sm w-1/4">✗</td>
            </tr>

            {/* Core Fundamentals */}
            <tr className="group border-t border-slate-800">
              <td className="p-4 text-left w-1/4">
                <div className="font-semibold text-white">Full financial statements</div>
                <div className="text-xs text-slate-500 mt-1">
                  Income, balance sheet & cash flow data
                </div>
              </td>
              <td className="p-4 border border-slate-700 text-emerald-500 text-sm w-1/4 transition-all">
                ✓
              </td>
              <td className="p-4 border border-slate-700 text-emerald-400 text-sm w-1/4">✓</td>
              <td className="p-4 border border-slate-700 text-emerald-400 text-sm w-1/4">✓</td>
            </tr>

            {/* Usage Limits */}
            <tr className="group border-t border-slate-800 bg-slate-900/40">
              <td className="p-4 text-left w-1/4">
                <div className="font-semibold text-white">Free API calls / day</div>
                <div className="text-xs text-slate-500 mt-1">
                  No credit card required
                </div>
              </td>
              <td className="p-4 border border-slate-700 text-white text-sm w-1/4 transition-all">
                100
              </td>
              <td className="p-4 border border-slate-700 text-white text-sm w-1/4">250</td>
              <td className="p-4 border border-slate-700 text-white text-sm w-1/4">25</td>
            </tr>

          </tbody>
        </table>
      </div>

      {/* Retail CTA Reinforcement */}
      <div className="mt-14 text-center">
        <p className="text-emerald-400 font-semibold mb-2 text-lg">
          Follow the smart money — not just the price chart.
        </p>
        <p className="text-slate-400 mb-6 text-sm">
          Start free. No credit card. Instant access.
        </p>

        <Link to="/register" className="inline-block bg-emerald-600 hover:bg-emerald-500 hover:scale-110 active:scale-100 transition-all duration-200 text-white font-semibold px-10 py-4 rounded-2xl shadow-2xl">
          Get Free Access →
        </Link>
      </div>
    </div>
  );
}

export default FreeTierComparison;
