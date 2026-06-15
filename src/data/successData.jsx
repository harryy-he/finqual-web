import { useState } from "react";

function SuccessData( {apiKey}) {
    if (!apiKey) return null; // ← prevents rendering without a key 
  const examples = [
    {
      title: "Apple income statement (2024–2025)",
      url: `https://finqual.up.railway.app/income-statement?ticker=AAPL&start=2024&end=2025&quarter=false&api_key=${apiKey}`,
      display: "GET /income-statement?ticker=AAPL&start=2024&end=2025&quarter=false&api_key=YOUR_API_KEY"
    },
    {
      title: "Latest Berkshire Hathaway 13F holdings",
      url: `https://finqual.up.railway.app/13f?cik=0001067983&period=1&api_key=${apiKey}`,
      display: "GET /13f?cik=0001067983&period=1&api_key=YOUR_API_KEY"
    },
    {
      title: "NVDA insider transactions (past month)",
      url: `https://finqual.up.railway.app/insider-transactions?ticker=NVDA&period=1m&api_key=${apiKey}`,
      display: "GET /insider-transactions?ticker=NVDA&period=1m&api_key=YOUR_API_KEY"
    }
  ];

  const endpointClass =
    "block bg-slate-900 border border-slate-800 rounded-md px-4 py-3 font-mono text-s text-blue-400 hover:border-blue-500/40 hover:text-blue-300 shadow-md hover:shadow-lg transition break-all relative";

  const [copiedIndex, setCopiedIndex] = useState(null);

  return (
    <div className="max-w-3xl mx-auto mt-6">
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
        <h2 className="text-white text-l font-semibold mb-6">
          Click any endpoint below to try it immediately with your generated API key
        </h2>

        <div className="space-y-4 text-l">
          {examples.map((ex, idx) => (
            <div key={ex.url}>
              <div className="text-slate-300 mb-2 font-medium">{ex.title}</div>
              <div className="relative">
                <a
                  href={ex.url}    
                  target="_blank"           // open in new tab
                  rel="noopener noreferrer" // security
                  className={endpointClass}
                  title="Simply click the URL to open in a new tab"
                >
                {ex.display.replace("YOUR_API_KEY", apiKey)}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SuccessData;