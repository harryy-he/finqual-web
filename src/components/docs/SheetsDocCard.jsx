import { useState } from 'react';

export default function SheetsDocCard({ item }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="scroll-mt-28 bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h2 className="text-xl font-semibold text-blue-400 mb-2">{item.title}</h2>
      <div className="border-b border-slate-800 mb-4" />
      <p className="text-slate-400 mb-4">{item.description}</p>

      {item.example ? (
        <>
          <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">
            {item.exampleLabel || "Example formula"}
          </p>

          <div className="relative mb-4 flex">
            <pre className="flex-1 bg-slate-950 border border-slate-800 text-blue-300 text-sm font-mono rounded-l-md px-4 py-2 whitespace-pre-wrap break-all">
              {item.example}
            </pre>

            <div className="w-24 bg-slate-900 border border-l-0 border-slate-800 rounded-r-md flex items-center justify-center">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(item.example);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1500);
                }}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-md font-medium transition select-none"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        </>
      ) : null}

      {item.showParams ? (
        <>
          <div className="border-t border-slate-800 my-6" />
          <div className="mb-6">
            <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">{item.paramsTitle || "Parameters"}</p>
            <table className="w-full table-fixed text-left text-slate-300 text-sm">
              <thead>
                <tr className="text-slate-400">
                  <th className="py-2 font-medium w-[25%]">Parameter</th>
                  <th className="py-2 font-medium w-[25%]">Type</th>
                  <th className="py-2 font-medium w-[60%]">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {(item.params || []).map((p) => (
                  <tr key={p.name}>
                    <td className="py-3 font-mono text-blue-400">{p.name}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-xs">{p.type}</span>
                    </td>
                    <td className="py-3">{p.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
    </div>
  );
}
