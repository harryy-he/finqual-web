import { useEffect, useState } from 'react';

export default function BerkshirePositionsChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Dummy data: positions and transactions
    const dummyData = [
      { ticker: 'AAPL', type: '13F', shares: 500_000 },
      { ticker: 'MSFT', type: '13F', shares: 300_000 },
      { ticker: 'KO', type: '13F', shares: 150_000 },
      { ticker: 'AAPL', type: 'Insider Buy', shares: 10_000 },
      { ticker: 'MSFT', type: 'Insider Sell', shares: 5_000 },
      { ticker: 'KO', type: 'Insider Buy', shares: 2_500 },
    ];
    setData(dummyData);
  }, []);

  // Determine max shares for scaling bars
  const maxShares = Math.max(...data.filter(d => d.type === '13F').map(d => d.shares));

  const positions = data.filter(d => d.type === '13F');
  const transactions = data.filter(d => d.type !== '13F');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Berkshire Positions & Insider Transactions</h3>
      
      <div className="flex gap-6 items-end h-64">
        {positions.map((pos) => {
          const relatedTx = transactions.filter(t => t.ticker === pos.ticker);
          return (
            <div key={pos.ticker} className="flex-1 flex flex-col items-center relative">
              {/* 13F Bar */}
              <div
                className="w-8 bg-blue-500 rounded-t-md relative"
                style={{ height: `${(pos.shares / maxShares) * 100}%` }}
              >
                {/* Transaction dots */}
                {relatedTx.map((tx, i) => (
                  <div
                    key={i}
                    className={`absolute w-3 h-3 rounded-full ${tx.type === 'Insider Buy' ? 'bg-green-400' : 'bg-red-500'}`}
                    style={{
                      bottom: `${(tx.shares / maxShares) * 100}%`,
                      left: '50%',
                      transform: 'translateX(-50%)',
                    }}
                    title={`${tx.type}: ${tx.shares.toLocaleString()} shares`}
                  ></div>
                ))}
              </div>
              <span className="text-xs text-slate-300 mt-1">{pos.ticker}</span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex justify-between text-xs text-slate-400 mt-4">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-blue-500 inline-block rounded-full"></span> 13-F Holdings
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-green-400 inline-block rounded-full"></span> Insider Buy
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-red-500 inline-block rounded-full"></span> Insider Sell
        </span>
      </div>
    </div>
  );
}