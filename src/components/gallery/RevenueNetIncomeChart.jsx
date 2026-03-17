import { useState, useEffect } from 'react';

export default function RevenueNetIncomeChart({ ticker = "AAPL" }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Dummy data
    const dummyData = [
      { period: '2022-Q1', revenue: 120, netIncome: 50 },
      { period: '2022-Q2', revenue: 140, netIncome: 60 },
      { period: '2022-Q3', revenue: 130, netIncome: 55 },
      { period: '2022-Q4', revenue: 150, netIncome: 70 },
      { period: '2023-Q1', revenue: 160, netIncome: 80 },
    ];
    setData(dummyData);
  }, []);

  // Find max value for scaling
  const maxVal = Math.max(...data.flatMap(d => [d.revenue, d.netIncome]));

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Quarterly Revenue & Net Income: {ticker}</h3>
      <div className="flex gap-4 items-end h-64">
        {data.map((d) => (
          <div key={d.period} className="flex-1 flex flex-col items-center">
            <div className="flex flex-col gap-1">
              {/* Revenue bar */}
              <div
                className="w-6 bg-blue-500 rounded-t-md"
                style={{ height: `${(d.revenue / maxVal) * 100}%` }}
              />
              {/* Net Income bar */}
              <div
                className="w-6 bg-green-500 rounded-t-md"
                style={{ height: `${(d.netIncome / maxVal) * 100}%` }}
              />
            </div>
            <span className="text-xs text-slate-300 mt-1">{d.period}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs text-slate-400 mt-4">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-blue-500 inline-block rounded-full"></span> Revenue
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 inline-block rounded-full"></span> Net Income
        </span>
      </div>
    </div>
  );
}