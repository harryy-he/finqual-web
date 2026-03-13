import { DOCS_ENDPOINTS } from '../../data/docsData';
import { Link } from 'react-router-dom';
import { HOME_FEATURES } from '../../data/homeData';

export default function ExampleOutput() {
  const incomeStatementEndpoint = DOCS_ENDPOINTS.find(
    (e) => e.path === '/income-statement'
  );

  if (!incomeStatementEndpoint) return null;

  return (
    <div className="text-left bg-slate-900 border border-slate-800 rounded-2xl p-8">
      {/* Heading + Description */}
      <div className="max-w-4xl mb-8">
        <h2 className="text-2xl font-semibold text-white mb-2">Example API Response</h2>
        <p className="text-slate-300 text-lg">
          Here's what a normalized <span className="font-semibold text-white">income statement</span> for{' '}
          <span className="font-semibold text-white">AAPL</span> looks like —{' '}
            ready to plug into backtests, dashboards, or LLM-powered models.
        </p>
      </div>

      {/* JSON Output */}
      <pre className="overflow-x-auto text-sm text-slate-200 bg-slate-950 border border-slate-800 rounded-xl p-5 mb-8">
        {incomeStatementEndpoint.exampleOutput}
      </pre>

      {/* Feature Grid (from HOME_FEATURES) */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {HOME_FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 flex flex-col items-start"
          >
            {feature.icon}
            <h3 className="text-lg font-semibold text-white mb-1">{feature.title}</h3>
            <h4 className="text-blue-400 font-semibold mb-2">{feature.subtitle}</h4>
            <p className="text-slate-300 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Call-to-Actions */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <Link
          to="/docs"
          className="inline-flex items-center justify-center bg-slate-900 border border-slate-700 text-white px-6 py-3 rounded-md font-medium hover:bg-slate-700 transition"
        >
          View request examples
        </Link>

        <Link
          to="/register?tier=free"
          className="inline-flex items-center justify-center bg-blue-500 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-600 transition"
        >
          Get a free API key to try
        </Link>
      </div>
    </div>
  );
}