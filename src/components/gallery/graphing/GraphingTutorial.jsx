// src/components/gallery/graphing/GraphingTutorial.jsx
import ContentWrapper from "../../layout/ContentWrapper";
import { Helmet } from "react-helmet-async";
import { Link } from 'react-router-dom';

import revenueImg from "./images/combined_financials.png";

const codeBlockStyle = {
  background: "#111827",
  color: "#f8fafc",
  padding: "1rem",
  borderRadius: "8px",
  overflowX: "auto",
  margin: "1rem 0",
  fontSize: "0.9rem",
  lineHeight: "1.5rem",
  whiteSpace: "pre-wrap",
  wordBreak: "break-all",
};

const sectionTitleStyle = { fontSize: "1.25rem", marginTop: "2rem", fontWeight: 600, color: "#fff" };
const paragraphStyle = { fontSize: "1rem", color: "#d1d5db", margin: "0.75rem 0" };
const figureStyle = { width: "100%", margin: "0.5rem auto 1.5rem", display: "block", borderRadius: "8px" };
const captionStyle = { textAlign: "center", fontSize: "0.85rem", color: "#9ca3af", marginBottom: "2rem" };

export default function GraphingTutorialPage() {
  return (
    <ContentWrapper>
      <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
        <Helmet>
          <title>Finqual API Tutorial | Visualize Financials with Python</title>
          <meta
            name="description"
            content="Learn how to fetch and visualize financials using the Finqual API with Python, pandas, and Matplotlib."
          />
        </Helmet>

        <h1 style={{ fontSize: "2rem", fontWeight: 700, color: "#fff" }}>
          Visualizing Financials with Finqual API
        </h1>

        <p style={paragraphStyle}>
          Welcome to this tutorial showcasing the power of <strong>finqual.app</strong>. Here, we’ll fetch financial statements for a company, compute key metrics, and create visualizations to understand its performance over time. Using the Finqual API with Python, you can access income statements, balance sheets, and cash flow data effortlessly.
        </p>

        {/* Step 1 */}
        <h2 style={sectionTitleStyle}>Step 1: Setup & Install Packages</h2>
        <p style={paragraphStyle}>
          Before we start, we need to install Python libraries that allow us to fetch data and create charts. <strong>pandas</strong> helps with data manipulation, <strong>matplotlib</strong> is for plotting, and <strong>requests</strong> handles API calls.
        </p>
        <pre style={codeBlockStyle}><code>pip install pandas matplotlib requests</code></pre>

        {/* Step 2 */}
        <h2 style={sectionTitleStyle}>Step 2: Fetch Data</h2>
        <p style={paragraphStyle}>
          Now we connect to the <strong>Finqual API</strong> to fetch the company's financial data. We retrieve the income statement, cash flow statement, and balance sheet. The API returns JSON, which we convert into <strong>pandas DataFrames</strong> for easy manipulation.
        </p>
        <pre style={codeBlockStyle}>
          <code>{`import requests
import pandas as pd

API_KEY = "YOUR_API_KEY"  # <- Replace with your actual API key
TICKER = "AAPL"
START = 2020
END = 2025
QUARTER = False

# --- Fetch financial statements

income_url = f"https://finqual.leapcell.app/income-statement?ticker={TICKER}&start={START}&end={END}&quarter={QUARTER}&api_key={API_KEY}"

cashflow_url = f"https://finqual.leapcell.app/cash-flow-statement?ticker={TICKER}&start={START}&end={END}&quarter={QUARTER}&api_key={API_KEY}"

balance_url = f"https://finqual.leapcell.app/balance-sheet?ticker={TICKER}&start={START}&end={END}&quarter={QUARTER}&api_key={API_KEY}"

income_data = requests.get(income_url).json()
cashflow_data = requests.get(cashflow_url).json()
balance_data = requests.get(balance_url).json()

income_df = pd.DataFrame.from_dict(income_data["financials"], orient="index")
cash_df = pd.DataFrame.from_dict(cashflow_data["financials"], orient="index")
balance_df = pd.DataFrame.from_dict(balance_data["financials"], orient="index")

for df in [income_df, cash_df, balance_df]:
    df.index = df.index.astype(int)
    df.sort_index(inplace=True)`}</code>
        </pre>

        {/* Step 3 */}
        <h2 style={sectionTitleStyle}>Step 3: Merge Data & Calculations</h2>
        <p style={paragraphStyle}>
          Once we have the raw data, we merge the key metrics into a single DataFrame. This allows us to calculate ratios like <strong>Net Margin</strong>, <strong>Operating Margin</strong>, and <strong>Operating Cashflow Margin</strong>. These metrics are essential to understand the company's profitability and cash generation.
        </p>
        <pre style={codeBlockStyle}>
          <code>{`df = pd.DataFrame({
    "Assets": balance_df["totalAssets"],
    "Liabilities": balance_df["totalLiabilitiesNetMinorityInterest"],
    "Revenue": income_df["totalRevenue"],
    "NetIncome": income_df["netIncome"],
    "OperatingIncome": income_df["operatingIncome"],
    "OperatingCashFlow": cash_df["operatingCashFlow"]
})

df_b = df / 1e9  # Convert to billions
df_b["NetMargin"] = df["NetIncome"] / df["Revenue"] * 100
df_b["OperatingMargin"] = df["OperatingIncome"] / df["Revenue"] * 100
df_b["OperatingCashFlowMargin"] = df["OperatingCashFlow"] / df["Revenue"] * 100
years = df_b.index`}</code>
        </pre>

        {/* Step 4 */}
        <h2 style={sectionTitleStyle}>Step 4: Charts</h2>
        <p style={paragraphStyle}>
          With our calculations complete, we can visualize the data. Charts make it easy to spot trends in revenue, net income, margins, and the balance sheet. Finqual’s structured API allows you to create these visuals quickly for any public company.
        </p>

        {/* Chart 1 */}
        <pre style={codeBlockStyle}>
          <code>{`fig, axes = plt.subplots(2, 2, figsize=(16, 12))  # 2x2 grid

# --- Chart 1 - Revenue vs Net Income

ax = axes[0, 0]
ax.bar(years - 0.2, df_b["Revenue"], width=0.4)
ax.bar(years + 0.2, df_b["NetIncome"], width=0.4)
ax.set_title(f"{TICKER} Revenue vs Net Income")
ax.set_ylabel("Billions USD")
ax.set_xlabel("Year")
ax.grid(axis="y", linestyle="--", alpha=0.4)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
ax.legend(["Revenue", "Net Income"], frameon=False)

# Chart 2 - Operating Margin

ax = axes[0, 1]
ax.plot(years, df_b["OperatingMargin"], marker="o")
ax.set_title("Operating Margin (%)")
ax.set_xlabel("Year")
ax.set_ylabel("Percent")
ax.yaxis.set_major_formatter(mtick.PercentFormatter())
ax.grid(axis="y", linestyle="--", alpha=0.4)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)

# ---Chart 3 - Assets vs Liabilities

ax = axes[1, 0]
ax.bar(years - 0.2, df_b["Assets"], width=0.4)
ax.bar(years + 0.2, df_b["Liabilities"], width=0.4)
ax.set_title("Assets vs Liabilities")
ax.set_ylabel("Billions USD")
ax.set_xlabel("Year")
ax.grid(axis="y", linestyle="--", alpha=0.4)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
ax.legend(["Assets", "Liabilities"], frameon=False)

# --- Chart 4 - Operating Cashflow Margin

ax = axes[1, 1]
ax.plot(years, df_b["OperatingCashFlowMargin"], marker="o")
ax.set_title("Operating Cashflow Margin (%)")
ax.set_xlabel("Year")
ax.set_ylabel("Percent")
ax.yaxis.set_major_formatter(mtick.PercentFormatter())
ax.grid(axis="y", linestyle="--", alpha=0.4)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)

plt.tight_layout()
plt.show()`}</code>
        </pre>
        <img src={revenueImg} alt="Combined Financials" style={figureStyle} />
        <div style={captionStyle}>Figure 1: Combined Financials</div>

        {/* Back to gallery */}
        <div style={{ marginTop: "3rem", textAlign: "center" }}>
          <Link 
            to="/gallery" 
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              backgroundColor: "#2563eb",
              color: "#fff",
              fontWeight: 600,
              borderRadius: "8px",
              textDecoration: "none",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = "#1d4ed8"}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = "#2563eb"}
          >
            ← Back to Gallery
          </Link>
        </div>

      </div>
    </ContentWrapper>
  );
}