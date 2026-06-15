import TutorialTemplate from "../TutorialTemplate";
import combinedImg from "./images/berkshire_13f.png";

const steps = [
  {
    title: "Step 1: Fetch 13F Holdings",
    text: "We fetch Berkshire Hathaway's latest and previous 13F filings using its CIK code. The API returns a JSON containing all holdings, including CUSIP, issuer, number of shares, total value, and portfolio weight.",
  },
  {
    title: "Step 2: Parse and Align Holdings",
    text: "Convert the JSON holdings into pandas DataFrames and align them on CUSIP. This allows calculation of weight changes and comparison between latest and previous filings.",
  },
  {
    title: "Step 3: Calculate Weight Changes",
    text: "Compute the change in portfolio weight for each holding and sort the holdings by latest portfolio weight. This highlights which investments have increased or decreased in importance.",
  },
  {
    title: "Step 4: Visualize Top Holdings",
    text: "We create two charts: one for the top 10 holdings by current portfolio weight, and another comparing previous vs latest weights to show portfolio shifts.",
  }
];

const codeBlocks = [
  `import requests
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

API_KEY = "YOUR_API_KEY"
CIK = "0001067983"  # Berkshire Hathaway
PERIOD = 2  # latest + previous filings

url = f"https://finqual.up.railway.app/13f?cik={CIK}&period={PERIOD}&api_key={API_KEY}"
resp = requests.get(url)
data = resp.json()
print(data)`,
  `# Convert holdings to DataFrames
latest = pd.DataFrame(data[0]["holdings"])
previous = pd.DataFrame(data[1]["holdings"])

# Ensure numeric types
for df in [latest, previous]:
    for col in ["TotalShares", "TotalValue_USD", "PortfolioWeight"]:
        df[col] = pd.to_numeric(df[col])

# Merge holdings by CUSIP
merged = latest.merge(previous, on="CUSIP", how="outer", suffixes=("_latest", "_prev"))
merged["PortfolioWeight_prev"] = merged["PortfolioWeight_prev"].fillna(0)`,
  `# Calculate weight changes
merged["WeightChange"] = merged["PortfolioWeight_latest"] - merged["PortfolioWeight_prev"]

# Sort by latest weight
merged.sort_values("PortfolioWeight_latest", ascending=False, inplace=True)`,
  `# Plot top 10 holdings and changes
top_n = 10
top_holdings = merged.head(top_n)

fig, axes = plt.subplots(1, 2, figsize=(18, 7))

# Graph 1: Current Top 10 Holdings
axes[0].barh(top_holdings["Issuer_latest"][::-1], top_holdings["PortfolioWeight_latest"][::-1]*100, color="#2563eb")
axes[0].set_xlabel("Portfolio Weight (%)")
axes[0].set_title("Top 10 Holdings by Current Portfolio Weight")
axes[0].grid(axis="x", linestyle="--", alpha=0.5)

# Graph 2: Previous vs Latest
width = 0.35
indices = np.arange(top_n)
axes[1].bar(indices - width/2, top_holdings["PortfolioWeight_prev"][::-1]*100, width=width, label="Previous", color="#6b7280")
axes[1].bar(indices + width/2, top_holdings["PortfolioWeight_latest"][::-1]*100, width=width, label="Latest", color="#2563eb")
axes[1].set_xticks(indices)
axes[1].set_xticklabels(top_holdings["Issuer_latest"][::-1], rotation=45, ha="right")
axes[1].set_ylabel("Portfolio Weight (%)")
axes[1].set_title("Top 10 Holdings: Previous vs Latest Filing")
axes[1].legend()
axes[1].grid(axis="y", linestyle="--", alpha=0.5)

plt.tight_layout()
plt.show()`
];

const images = [null, null, null, combinedImg];
const captions = [null, null, null, "Figure 1: Top 10 Holdings and Portfolio Weight Changes"];

export default function InstitutionalPage() {
  return (
    <TutorialTemplate
      title="Berkshire Hathaway 13F Holdings Analysis"
      description="Fetch and analyze Berkshire Hathaway's 13F filings using Finqual API. Visualize top holdings and changes from previous filings."
      steps={steps}
      codeBlocks={codeBlocks}
      images={images}
      captions={captions}
      backLink="/gallery"
    />
  );
}