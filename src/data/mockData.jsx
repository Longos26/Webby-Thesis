// ─── Mock Data ─────────────────────────────────────────────────────────────────

export const MOCK_SCRAPING_JOBS = [
  { id: 'job-001', name: 'E-Commerce Price Crawler', status: 'running', progress: 67, target: 'amazon.com',     records: 12847, errors: 3,  schedule: 'Every 6h',  lastRun: '2 min ago' },
  { id: 'job-002', name: 'Product Review Scraper',   status: 'paused',  progress: 45, target: 'trustpilot.com', records: 5320,  errors: 0,  schedule: 'Daily 2AM', lastRun: '3h ago' },
  { id: 'job-003', name: 'Competitor Analysis Bot',  status: 'queued',  progress: 0,  target: 'shopify stores', records: 0,     errors: 0,  schedule: 'Weekly',    lastRun: 'Never' },
  { id: 'job-004', name: 'News & Sentiment Feed',    status: 'running', progress: 89, target: 'reuters.com',    records: 3210,  errors: 1,  schedule: 'Every 1h',  lastRun: '45s ago' },
  { id: 'job-005', name: 'Social Media Monitor',     status: 'error',   progress: 32, target: 'twitter/x API',  records: 890,   errors: 47, schedule: 'Every 30m', lastRun: '12 min ago' },
];

export const MOCK_PROXY_POOLS = [
  { id: 'pool-us', region: 'US East',      total: 250, active: 218, banned: 12, requests: 48200, successRate: 98.2 },
  { id: 'pool-eu', region: 'EU West',      total: 180, active: 165, banned: 5,  requests: 31500, successRate: 99.1 },
  { id: 'pool-ap', region: 'Asia Pacific', total: 120, active: 98,  banned: 22, requests: 19800, successRate: 94.7 },
];

export const MOCK_AI_MODELS = [
  { name: 'Product Name Extractor', version: 'v2.3', accuracy: 97.4, status: 'active',       lastTrained: '3 days ago',   samples: 45200  },
  { name: 'Price Parser',           version: 'v1.8', accuracy: 99.1, status: 'active',       lastTrained: '1 week ago',   samples: 120000 },
  { name: 'Review Sentiment',       version: 'v3.0', accuracy: 91.2, status: 'training',     lastTrained: 'In progress',  samples: 88000  },
  { name: 'Category Classifier',    version: 'v1.2', accuracy: 85.6, status: 'needs_update', lastTrained: '2 months ago', samples: 22000  },
];

export const MOCK_STORAGE = [
  { label: 'Raw Data',   used: 284, total: 500, color: '#6366f1', unit: 'GB' },
  { label: 'Cleaned',    used: 97,  total: 200, color: '#10b981', unit: 'GB' },
  { label: 'Structured', used: 41,  total: 100, color: '#f97316', unit: 'GB' },
  { label: 'Models',     used: 8,   total: 50,  color: '#8b5cf6', unit: 'GB' },
];

export const MOCK_LOGS = [
  { level: 'info',    time: '14:32:01', job: 'E-Commerce Price Crawler', msg: 'Scraped 142 products from category page 7/12' },
  { level: 'warn',    time: '14:31:48', job: 'Social Media Monitor',     msg: 'Rate limit approaching (82% of hourly quota used)' },
  { level: 'error',   time: '14:31:22', job: 'Social Media Monitor',     msg: 'Proxy 103.45.67.89 banned — rotating to backup pool' },
  { level: 'info',    time: '14:30:55', job: 'News & Sentiment Feed',    msg: 'AI field mapping completed: 98 fields identified' },
  { level: 'info',    time: '14:30:30', job: 'Product Review Scraper',   msg: 'Job paused by admin user "sarah@acme.com"' },
  { level: 'success', time: '14:29:14', job: 'Price Parser Model',       msg: 'Model v1.8 inference batch completed (1,240 records in 3.2s)' },
];

export const MOCK_FIELD_MAPPINGS = [
  { field: 'product_name', confidence: 99, source: 'h1.product-title, [itemprop="name"]',     model: 'Product Name Extractor' },
  { field: 'price',        confidence: 98, source: '.price, [itemprop="price"], .cost',        model: 'Price Parser' },
  { field: 'rating',       confidence: 95, source: '.stars, [itemprop="ratingValue"]',         model: 'Review Sentiment' },
  { field: 'description',  confidence: 87, source: '.product-desc, [itemprop="description"]', model: 'Category Classifier' },
  { field: 'sku',          confidence: 72, source: '.sku, [data-sku], .product-id',            model: 'Price Parser' },
];

export const MOCK_RBAC = [
  { role: 'Super Admin',   users: 2,  permissions: ['all'],                           color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { role: 'Data Engineer', users: 5,  permissions: ['scraping', 'storage', 'models'], color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' },
  { role: 'ML Analyst',    users: 8,  permissions: ['models', 'export', 'view'],      color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  { role: 'Viewer',        users: 14, permissions: ['view', 'export'],                color: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300' },
];