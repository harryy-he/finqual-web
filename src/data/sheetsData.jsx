const SHEETS_PARAMS = [
  { name: "endpoint", type: "string", desc: "API endpoint path (e.g. /income-statement)" },
  { name: "ticker", type: "string", desc: "Ticker symbol (e.g. AAPL)" },
  { name: "start", type: "number", desc: "Starting fiscal year" },
  { name: "end", type: "number", desc: "Ending fiscal year" },
  { name: "quarter", type: "boolean", desc: "Return quarterly data instead of annual" },
];

export const SHEETS_ITEMS = [
    {
      group: "Setup",
      title: "Getting started",
      description: "Install the connector, then get a free API key and save it once per user.",
      body: "setup",
    },
    
    {
    group: "Formulas",
    title: "=FINQUALX",
    description: "Default function for Google Sheets, builds the query string for common inputs and outputs can be changed by modifying the formula.",
    example: `=FINQUALX("/income-statement", "AAPL", 2020, 2025, FALSE)`,
    showParams: true,
    paramsTitle: "Parameters",
    params: [
        { name: "endpoint", type: "string", desc: "Endpoint path (see API documentation for all endpoints)" },
        { name: "ticker", type: "string", desc: "Ticker symbol" },
        { name: "startYear", type: "number", desc: "Starting fiscal year" },
        { name: "endYear", type: "number", desc: "Ending fiscal year" },
        { name: "quarter", type: "boolean", desc: "Set to TRUE for quarterly data and FALSE for annual data" },
    ],
    },

    {
    group: "Formulas",
    title: "=FINQUAL",
    description: "Query any endpoint using a query string. Best when you want full flexibility over parameters.",
    example: `=FINQUAL("/balance-sheet", "ticker=AAPL&start=2020&end=2025&quarter=false")`,
    showParams: true,
    paramsTitle: "Parameters",
    params: [
        { name: "endPoint", type: "string", desc: "Endpoint path (see API documentation for all endpoints)"},
        { name: "queryString", type: "string", desc: "Endpoint query string parameters"},
    ],
    },

  {
    group: "Troubleshooting",
    title: "Common issues",
    description: "Most issues come down to API key setup, invalid inputs, or API errors.",
    body: "troubleshooting",
  },
];

export default SHEETS_PARAMS;
