// src/components/gallery/graphing/GraphingTutorial.jsx
import TutorialTemplate from "../TutorialTemplate";
import combinedImg from "./images/combined_financials.png";

const steps = [
  {
    title: "Step 1: Setup & Install Packages",
    text: "Before we start, we need to install Python libraries that allow us to fetch data and create charts. pandas helps with data manipulation, matplotlib is for plotting, and requests handles API calls.",
  },
  {
    title: "Step 2: Fetch Data",
    text: "Now we connect to the Finqual API to fetch the company's financial data. We retrieve the income statement, cash flow statement, and balance sheet. The API returns JSON, which we convert into pandas DataFrames for easy manipulation.",
  },
  {
    title: "Step 3: Merge Data & Calculations",
    text: "Once we have the raw data, we merge the key metrics into a single DataFrame. This allows us to calculate ratios like Net Margin, Operating Margin, and Operating Cashflow Margin. These metrics are essential to understand the company's profitability and cash generation.",
  },
  {
    title: "Step 4: Charts",
    text: "With our calculations complete, we can visualize the data. Charts make it easy to spot trends in revenue, net income, margins, and the balance sheet. Finqual’s structured API allows you to create these visuals quickly for any public company.",
  }
];

const codeBlocks = [
  `pip install pandas matplotlib requests`,
  `import requests
import pandas as pd
import matplotlib.pyplot as plt
import matplotlib.ticker as mtick

API_KEY = "YOUR_API_KEY"
TICKER = "AAPL"
START = 2020
END = 2025
QUARTER = False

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
    df.sort_index(inplace=True)`,
  `df = pd.DataFrame({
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

years = df_b.index`,
  `fig, axes = plt.subplots(2, 2, figsize=(16, 12))  # 2x2 grid

# --- Chart 1: Revenue vs Net Income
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

# --- Chart 2: Operating Margin (%)
ax = axes[0, 1]
ax.plot(years, df_b["OperatingMargin"], marker="o")
ax.set_title("Operating Margin (%)")
ax.set_xlabel("Year")
ax.set_ylabel("Percent")
ax.yaxis.set_major_formatter(mtick.PercentFormatter())
ax.grid(axis="y", linestyle="--", alpha=0.4)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)

# --- Chart 3: Assets vs Liabilities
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

# --- Chart 4: Operating Cashflow Margin (%)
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
plt.show()`
];

const images = [null, null, null, combinedImg];
const captions = [null, null, null, "Figure 1: Combined Financials"];

export default function GraphingTutorialPage() {
  return (
    <TutorialTemplate
      title="Visualizing Financials with Finqual API"
      description="Fetch and visualize financials using Finqual API with Python, pandas, and Matplotlib."
      steps={steps}
      codeBlocks={codeBlocks}
      images={images}
      captions={captions}
      backLink="/gallery"
    />
  );
}