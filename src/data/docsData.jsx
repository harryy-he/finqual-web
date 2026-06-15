export const DOCS_PARAMS = [
  { name: 'ticker', type: 'string', desc: 'Ticker symbol of the company (e.g. AAPL)' },
  { name: 'start', type: 'number', desc: 'Starting fiscal year' },
  { name: 'end', type: 'number', desc: 'Ending fiscal year' },
  { name: 'quarter', type: 'boolean', desc: 'Return quarterly data instead of annual' },
  { name: 'api_key', type: 'string', desc: 'Your Finqual API authentication key' }
];

export const DOCS_ENDPOINTS = [
  {
    path: '/income-statement',
    description: 'Retrieve annual or quarterly income statements for a given ticker.',
    exampleUrl:
      'https://finqual.up.railway.app/income-statement?ticker=AAPL&start=2020&end=2025&quarter=false&api_key=YOUR_API_KEY',
    exampleOutput: `{
  "ticker": "AAPL",
  "financials": {
    "2025": {
      "totalRevenue": 416161000000,
      "costOfRevenue": 220960000000,
      "grossProfit": 195201000000,
      "sellingGeneralAndAdministration": 27601000000,
      "researchAndDevelopment": 34550000000,
      "otherOperatingIncomeExpense": 0,
      "operatingIncome": 133050000000,
      "interestExpense": 416161000000,
      "otherNonOperatingIncomeExpense": 415840000000,
      "pretaxIncome": 132729000000,
      "taxProvision": 20719000000,
      "netIncome": 112010000000
    }
  }
}`
  },
  {
    path: '/balance-sheet',
    description: 'Access company balance sheet data including assets, liabilities, and equity.',
    exampleUrl:
      'https://finqual.up.railway.app/balance-sheet?ticker=AAPL&start=2020&end=2025&quarter=false&api_key=YOUR_API_KEY',
    exampleOutput: `{
  "ticker": "AAPL",
  "financials": {
    "2025": {
      "totalAssets": 359241000000,
      "currentAssets": 147957000000,
      "otherShortTermInvestments": 18763000000,
      "receivables": 108891000000,
      "inventory": 5718000000,
      "otherCurrentAssets": 14585000000,
      "totalNonCurrentAssets": 211284000000,
      "netPpe": 49834000000,
      "goodwill": 0,
      "investmentsAndAdvances": 77723000000,
      "otherNon-currentAssets": 0,
      "totalLiabilitiesNetMinorityInterest": 285508000000,
      "currentLiabilities": 165631000000,
      "accountsPayable": 69860000000,
      "currentDebt": 12393000000,
      "currentCapitalLeaseObligation": 1579000000,
      "otherCurrentLiabilities": 66387000000,
      "totalNonCurrentLiabilitiesNetMinorityInterest": 119877000000,
      "longTermDebt": 90678000000,
      "longTermCapitalLeaseObligation": 10911000000,
      "otherNon-currentLiabilities": 0,
      "stockholdersEquity": 73733000000,
      "capitalStock": 0,
      "retainedEarnings": -14264000000,
      "sharesOutstanding": 14776353000
    }
  }
}`
  },
  {
    path: '/cash-flow-statement',
    description: 'Retrieve operating, investing, and financing cash flow data.',
    exampleUrl:
      'https://finqual.up.railway.app/cash-flow-statement?ticker=AAPL&start=2020&end=2025&quarter=false&api_key=YOUR_API_KEY',
    exampleOutput: `{
  "ticker": "AAPL",
  "financials": {
    "2025": {
      "operatingCashFlow": 111482000000,
      "depreciationAndAmortization": 11698000000,
      "investingCashFlow": 15195000000,
      "financingCashFlow": -120686000000,
      "endCashPosition": 35934000000
    }
  }
}`
  },
  {
    path: '/profitability-ratios',
    description: 'Evaluate margins and returns including ROE, ROA, and gross margin.',
    exampleUrl:
      'https://finqual.up.railway.app/profitability-ratios?ticker=AAPL&start=2020&end=2025&quarter=false&api_key=YOUR_API_KEY',
    exampleOutput: `{
  "ticker": "AAPL",
  "financials": {
    "2025": {
      "sg&aRatio": 6.63,
      "r&dRatio": 8.30,
      "operatingMargin": 31.97,
      "grossMargin": 46.91,
      "roa": 13.18,
      "roe": 151.91,
      "roic": 54.98,
    }
  }
}`
  },
  {
    path: '/liquidity-ratios',
    description: 'Analyze short-term financial health using liquidity ratios.',
    exampleUrl:
      'https://finqual.up.railway.app/liquidity-ratios?ticker=AAPL&start=2020&end=2025&quarter=false&api_key=YOUR_API_KEY',
    exampleOutput: `{
  "ticker": "AAPL",
  "financials": {
    "2025": {
      "currentRatio": 0.89,
      "quickRatio": 0.85,
      "debt-to-equityRatio": 3.87,
    }
  }
}`
  },
  {
    path: '/13f',
    description: 'Retrieve SEC Form 13F filings showing institutional investment positions.',
    params: [
      { name: 'cik', type: 'string', desc: 'CIK of the institutional filer' },
      { name: 'period', type: 'number', desc: 'Number of most recent filings to return' },
      { name: 'api_key', type: 'string', desc: 'Your Finqual API authentication key' }
    ],
    paramsTitle: 'Query parameters',
    exampleUrl:
      'https://finqual.up.railway.app/13f?cik=0001067983&period=2&api_key=YOUR_API_KEY',
    exampleOutput: `[
  {
    "accessionNumber": "0001193125-26-054580",
    "cik": "0001067983",
    "filingDate": "2026-02-17",
    "holdings": [
      {
        "CIK": "0001067983",
        "CUSIP": "037833100",
        "Issuer": "APPLE INC",
        "TitleOfClass": "COM",
        "AssetType": "Equity",
        "TotalShares": 227917808.0,
        "TotalValue_USD": 61961735283000.0,
        "PortfolioWeight": 0.226,
        "filingDate": "2026-02-17",
        "reportDate": "2025-12-31",
        "accessionNumber": "0001193125-26-054580"
      },
      {
        "CIK": "0001067983",
        "CUSIP": "025816109",
        "Issuer": "AMERICAN EXPRESS CO",
        "TitleOfClass": "COM",
        "AssetType": "Equity",
        "TotalShares": 151610700.0,
        "TotalValue_USD": 56088378465000.0,
        "PortfolioWeight": 0.205,
        "filingDate": "2026-02-17",
        "reportDate": "2025-12-31",
        "accessionNumber": "0001193125-26-054580"
      },
      "..."
    ]
  },
  {
    "accessionNumber": "0001193125-25-282901",
    "cik": "0001067983",
    "filingDate": "2025-11-14",
    "holdings": [
      "..."
    ]
  }
]`
  },
  {
    path: '/insider-transactions',
    description: 'Access SEC Form 4 filings showing insider trading transactions for a company.',
    params: [
      { name: 'ticker', type: 'string', desc: 'Ticker symbol of the company' },
      { name: 'period', type: 'string', desc: 'Lookback window (e.g. 1m, 1y)' },
      { name: 'api_key', type: 'string', desc: 'Your Finqual API authentication key' }
    ],
    paramsTitle: 'Query parameters',
    exampleUrl:
      'https://finqual.up.railway.app/insider-transactions?ticker=NVDA&period=1m&api_key=YOUR_API_KEY',
    exampleOutput: `[
  {
    "accessionNumber": "0001588670-26-000004",
    "filingDate": "2026-02-06",
    "ticker": "NVDA",
    "transactions": [
      {
        "Ticker": "NVDA",
        "Security": "Common",
        "Date": "2026-02-04",
        "Name": "Kress Colette",
        "Position": "EVP & Chief Financial Officer",
        "CSuite": true,
        "Officer": true,
        "Director": false,
        "10PercentOwner": false,
        "TransactionCode": "Open market sale",
        "Shares": 1287,
        "TransactionPrice": 172.543,
        "AcquisitionDisposal": "Disposal",
        "SharesOwnedFollowingTransaction": 873125,
        "OwnershipType": "Direct ownership",
        "TransactionType": "Non-Derivative Transaction",
        "filingDate": "2026-02-06",
        "reportDate": "2026-02-04"
      },
      {
        "Ticker": "NVDA",
        "Security": "Common",
        "Date": "2026-02-04",
        "Name": "Kress Colette",
        "Position": "EVP & Chief Financial Officer",
        "CSuite": true,
        "Officer": true,
        "Director": false,
        "10PercentOwner": false,
        "TransactionCode": "Open market sale",
        "Shares": 3524,
        "TransactionPrice": 173.406,
        "AcquisitionDisposal": "Disposal",
        "SharesOwnedFollowingTransaction": 869601,
        "OwnershipType": "Direct ownership",
        "TransactionType": "Non-Derivative Transaction",
        "filingDate": "2026-02-06",
        "reportDate": "2026-02-04"
      },
      "..."
    ]
  }
]`
  }
];
