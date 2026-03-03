export const PRICING_TIERS = [
  {
    name: 'Free',
    price: '$0.00/mo',
    features: ['100 API calls/day', '10 requests/minute', 'Past 5 years of data', 'Core financial statements'],
    insiderLimit: '1m',
    form13fLimit: 1,
    popular: false
  },
  {
    name: 'Basic',
    price: '$5.99/mo',
    features: ['5,000 API calls/day', '50 requests/minute', 'Past 10 years of data', 'All financial endpoints'],
    insiderLimit: '3m',
    form13fLimit: 3,
    popular: true
  },
  {
    name: 'Pro',
    price: '$19.99/mo',
    features: ['20,000 API calls/day', '200 requests/minute', 'Full historical data', 'All financial endpoints'],
    insiderLimit: '12m',
    form13fLimit: 8,
    popular: false
  }
];
