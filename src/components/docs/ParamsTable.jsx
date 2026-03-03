import { DOCS_PARAMS } from '../../data/docsData';

export default function ParamsTable({ title = "Parameters", params = DOCS_PARAMS }) {
  return (
    <div className="mb-6">
      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">{title}</p>
      <table className="w-full text-left text-slate-300 text-sm">
        <thead>
          <tr className="text-slate-400">
            <th className="py-2 font-medium">Parameter</th>
            <th className="py-2 font-medium">Type</th>
            <th className="py-2 font-medium">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {params.map((p) => (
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
  );
}
