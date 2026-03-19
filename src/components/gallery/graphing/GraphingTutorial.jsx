// src/pages/TutorialPage.jsx
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vsDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../../layout/ContentWrapper';

export default function GraphingTutorialPage() {
  return (
    <ContentWrapper>
      <Helmet>
        <title>Finqual API Tutorial | Visualize Financials with Python</title>
        <meta
          name="description"
          content="Learn how to fetch and visualize Apple financials using Finqual API with Python, pandas, and Matplotlib. Step-by-step tutorial with code."
        />
        <link rel="canonical" href="https://finqual.app/tutorial" />
      </Helmet>

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <h1 className="text-3xl font-semibold text-white">Visualizing Apple Financials with Finqual API</h1>
        <p className="text-slate-300">
          This tutorial shows how to fetch financial statements and create charts in Python using the Finqual API. 
          We'll cover income statement, cash flow, and balance sheet data, and create four key charts.
        </p>

        {/* Step 1: Setup */}
        <h2 className="text-2xl font-semibold text-white mt-8">Step 1: Setup</h2>
        <p className="text-slate-300">
          Install the required packages and import them:
        </p>
        <SyntaxHighlighter language="bash" style={vsDark}>
{`pip install pandas matplotlib requests`}
        </SyntaxHighlighter>
        <SyntaxHighlighter language="python" style={vsDark}>
{`import requests
import pandas as pd
import matplotlib.pyplot as plt
import matplotlib.ticker as mtick
import matplotlib.ticker as ticker

API_KEY = "YOUR_API_KEY"
TICKER = "AAPL"
START = 2020
END = 2025
QUARTER = False`}
        </SyntaxHighlighter>

        {/* Step 2: Fetch Data */}
        <h2 className="text-2xl font-semibold text-white mt-8">Step 2: Fetch Data</h2>
        <SyntaxHighlighter language="python" style={vsDark}>
{`income_url = f"https://finqual.leapcell.app/income-statement?ticker={TICKER}&start={START}&end={END}&quarter={QUARTER}&api_key={API_KEY}"
cashflow_url = f"https://finqual.leapcell.app/cash-flow-statement?ticker={TICKER}&start={START}&end={END}&quarter={QUARTER}&api_key={API_KEY}"
balance_url = f"https://finqual.leapcell.app/balance-sheet?ticker={TICKER}&start={START}&end={END}&quarter={QUARTER}&api_key={API_KEY}"

income_data = requests.get(income_url).json()
cashflow_data = requests.get(cashflow_url).json()
balance_data = requests.get(balance_url).json()`}
        </SyntaxHighlighter>

        {/* Step 3: Prepare Data */}
        <h2 className="text-2xl font-semibold text-white mt-8">Step 3: Prepare the Data</h2>
        <SyntaxHighlighter language="python" style={vsDark}>
{`income_df = pd.DataFrame.from_dict(income_data["financials"], orient="index")
cash_df = pd.DataFrame.from_dict(cashflow_data["financials"], orient="index")
balance_df = pd.DataFrame.from_dict(balance_data["financials"], orient="index")

for df in [income_df, cash_df, balance_df]:
    df.index = df.index.astype(int)
    df.sort_index(inplace=True)

df = pd.DataFrame({
    "Assets": balance_df["totalAssets"],
    "Liabilities": balance_df["totalLiabilitiesNetMinorityInterest"],
    "Revenue": income_df["totalRevenue"],
    "NetIncome": income_df["netIncome"],
    "OperatingIncome": income_df["operatingIncome"],
    "OperatingCashFlow": cash_df["operatingCashFlow"]
})

# Convert to billions
df_b = df / 1e9

# Calculate ratios
df_b["OperatingMargin"] = df["OperatingIncome"] / df["Revenue"] * 100
df_b["OperatingCashFlowMargin"] = df["OperatingCashFlow"] / df["Revenue"] * 100

years = df_b.index`}
        </SyntaxHighlighter>

        {/* Step 4: Assets vs Liabilities */}
        <h2 className="text-2xl font-semibold text-white mt-8">Step 4: Assets vs Liabilities</h2>
        <SyntaxHighlighter language="python" style={vsDark}>
        {`fig, ax = plt.subplots(figsize=(11,6))

        ax.bar(years - 0.2, df_b["Assets"], width=0.4)
        ax.bar(years + 0.2, df_b["Liabilities"], width=0.4)

        ax.set_title(f"{TICKER} Total Assets vs Total Liabilities", loc="left")
        ax.set_ylabel("Billions USD")
        ax.set_xlabel("Year")
        ax.grid(axis="y", linestyle="--", alpha=0.4)
        ax.spines["top"].set_visible(False)
        ax.spines["right"].set_visible(False)
        ax.legend(["Total Assets", "Total Liabilities"], frameon=False)

        plt.tight_layout()
        plt.show()`}
        </SyntaxHighlighter>
        <img src="/images/assets_vs_liabilities.png" alt="Assets vs Liabilities" />

        {/* Step 5: Operating Margin */}
        <h2 className="text-2xl font-semibold text-white mt-8">Step 5: Operating Margin</h2>
        <SyntaxHighlighter language="python" style={vsDark}>
{`fig, ax = plt.subplots(figsize=(11,6))

ax.plot(years, df_b["OperatingMargin"], marker="o")
ax.set_title(f"{TICKER} Operating Margin (%)", loc="left")
ax.set_xlabel("Year")
ax.set_ylabel("Percent")
ax.yaxis.set_major_formatter(mtick.PercentFormatter())
ax.grid(axis="y", linestyle="--", alpha=0.4)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)

plt.tight_layout()
plt.show()`}
        </SyntaxHighlighter>
        <img src="/images/operating_margin.png" alt="Operating Margin" />

        {/* Step 6: Net Income vs Operating Cash Flow */}
        <h2 className="text-2xl font-semibold text-white mt-8">Step 6: Net Income vs Operating Cash Flow</h2>
        <SyntaxHighlighter language="python" style={vsDark}>
{`fig, ax = plt.subplots(figsize=(11,6))

ax.bar(years - 0.2, df_b["NetIncome"], width=0.4)
ax.bar(years + 0.2, df_b["OperatingCashFlow"], width=0.4)

ax.set_title(f"{TICKER} Net Income vs Operating Cash Flow", loc="left")
ax.set_ylabel("Billions USD")
ax.set_xlabel("Year")
ax.grid(axis="y", linestyle="--", alpha=0.4)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
ax.legend(["Net Income", "Operating Cash Flow"], frameon=False)

plt.tight_layout()
plt.show()`}
        </SyntaxHighlighter>
        <img src="/images/netincome_vs_ocf.png" alt="Net Income vs Operating Cash Flow" />

        {/* Step 7: Operating Cash Flow Margin */}
        <h2 className="text-2xl font-semibold text-white mt-8">Step 7: Operating Cash Flow Margin</h2>
        <SyntaxHighlighter language="python" style={vsDark}>
{`fig, ax = plt.subplots(figsize=(11,6))

ax.plot(years, df_b["OperatingCashFlowMargin"], marker="o")
ax.set_title(f"{TICKER} Operating Cash Flow Margin (%)", loc="left")
ax.set_xlabel("Year")
ax.set_ylabel("Percent")
ax.yaxis.set_major_formatter(mtick.PercentFormatter())
ax.grid(axis="y", linestyle="--", alpha=0.4)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)

plt.tight_layout()
plt.show()`}
        </SyntaxHighlighter>
        <img src="/images/ocf_margin.png" alt="Operating Cash Flow Margin" />

        <h2 className="text-2xl font-semibold text-white mt-8">Next Steps</h2>
        <p className="text-slate-300">
          You can customize this tutorial by changing the ticker, start/end years, or adding new metrics like 
          <code>ROE</code>, <code>Debt-to-Equity</code>, or <code>Net Margin</code>. This page is designed for developers to copy, modify, and run.
        </p>
      </div>
    </ContentWrapper>
  );
}