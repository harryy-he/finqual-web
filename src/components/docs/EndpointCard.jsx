import { useState } from 'react';

export default function EndpointCard({ ep, ParamsTable }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="scroll-mt-28 bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h2 className="text-xl font-semibold text-blue-400 mb-2">{ep.path}</h2>
      <div className="border-b border-slate-800 mb-4" />
      <p className="text-slate-400 mb-4">{ep.description}</p>

      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Example request</p>

      <div className="relative mb-4 flex">
        {/* Code block */}
        <pre className="flex-1 bg-slate-950 border border-slate-800 text-blue-300 text-sm font-mono rounded-l-md px-4 py-2 whitespace-pre-wrap break-all">
          {ep.exampleUrl}
        </pre>

        {/* Copy container */}
        <div className="w-24 bg-slate-900 border border-l-0 border-slate-800 rounded-r-md flex items-center justify-center">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(ep.exampleUrl);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="
              text-xs
              bg-slate-800 hover:bg-slate-700
              text-slate-200
              px-3 py-1.5
              rounded-md
              font-medium
              transition
              select-none
            "
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      <div className="border-t border-slate-800 my-6" />

      <ParamsTable
        title={ep.paramsTitle || 'Parameters'}
        params={ep.params || undefined}
      />

      <div className="border-t border-slate-800 my-6" />

      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Example output</p>
      <pre className="bg-slate-950 border border-slate-800 p-4 rounded-md font-mono text-sm text-slate-200 overflow-x-auto">
        {ep.exampleOutput}
      </pre>
    </div>
  );
}
