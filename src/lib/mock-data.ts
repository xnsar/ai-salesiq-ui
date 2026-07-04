export type Kpi = {
  key: "revenue" | "orders" | "customers" | "profit";
  label: string;
  value: number;
  format: "currency" | "number";
  delta: number;
  spark: number[];
};

export const kpis: Kpi[] = [
  { key: "revenue", label: "Revenue", value: 1284560, format: "currency", delta: 12.4, spark: [40, 44, 52, 49, 58, 62, 68, 71, 78, 82, 88, 94] },
  { key: "orders", label: "Orders", value: 8429, format: "number", delta: 6.8, spark: [22, 28, 26, 30, 34, 33, 38, 42, 41, 46, 49, 54] },
  { key: "customers", label: "Customers", value: 2317, format: "number", delta: 3.1, spark: [10, 12, 13, 15, 14, 17, 19, 20, 22, 24, 25, 27] },
  { key: "profit", label: "Profit", value: 384210, format: "currency", delta: -1.9, spark: [30, 32, 29, 34, 33, 31, 36, 35, 33, 37, 36, 34] },
];

export const monthlySales = [
  { month: "Jan", revenue: 82000, profit: 24000 },
  { month: "Feb", revenue: 91500, profit: 27300 },
  { month: "Mar", revenue: 104300, profit: 31200 },
  { month: "Apr", revenue: 98700, profit: 29100 },
  { month: "May", revenue: 118400, profit: 35800 },
  { month: "Jun", revenue: 126900, profit: 39600 },
  { month: "Jul", revenue: 134200, profit: 41300 },
  { month: "Aug", revenue: 128700, profit: 38900 },
  { month: "Sep", revenue: 142100, profit: 44200 },
  { month: "Oct", revenue: 155800, profit: 48700 },
  { month: "Nov", revenue: 168300, profit: 52100 },
  { month: "Dec", revenue: 181400, profit: 57900 },
];

export const categories = [
  { name: "Electronics", value: 384000 },
  { name: "Apparel", value: 268000 },
  { name: "Home & Living", value: 214000 },
  { name: "Beauty", value: 172000 },
  { name: "Sports", value: 128000 },
  { name: "Books", value: 96000 },
];

export const regions = [
  { region: "North America", value: 462000 },
  { region: "Europe", value: 358000 },
  { region: "Asia Pacific", value: 284000 },
  { region: "Latin America", value: 118000 },
  { region: "Middle East", value: 62000 },
];

export const topProducts = [
  { name: "Nimbus Pro Headphones", units: 1284, revenue: 168420 },
  { name: "Aurora 4K Monitor", units: 962, revenue: 154720 },
  { name: "Meridian Smartwatch", units: 1120, revenue: 138900 },
  { name: "Halo Wireless Keyboard", units: 1580, revenue: 112640 },
  { name: "Zephyr Ergonomic Chair", units: 428, revenue: 98240 },
];

export const topCustomers = [
  { name: "Acme Corporation", email: "billing@acme.com", orders: 142, spend: 284620, tier: "Enterprise" },
  { name: "Globex Industries", email: "ops@globex.io", orders: 118, spend: 218450, tier: "Enterprise" },
  { name: "Initech Systems", email: "ap@initech.com", orders: 96, spend: 184320, tier: "Growth" },
  { name: "Umbra Studio", email: "hello@umbra.co", orders: 74, spend: 142800, tier: "Growth" },
  { name: "Vertex Labs", email: "team@vertex.ai", orders: 62, spend: 118240, tier: "Startup" },
];

export const recentOrders = [
  { id: "ORD-10284", customer: "Acme Corporation", product: "Nimbus Pro Headphones", amount: 4820, status: "Completed", date: "2026-07-03" },
  { id: "ORD-10283", customer: "Globex Industries", product: "Aurora 4K Monitor", amount: 3120, status: "Processing", date: "2026-07-03" },
  { id: "ORD-10282", customer: "Umbra Studio", product: "Halo Wireless Keyboard", amount: 640, status: "Completed", date: "2026-07-02" },
  { id: "ORD-10281", customer: "Vertex Labs", product: "Meridian Smartwatch", amount: 1280, status: "Refunded", date: "2026-07-02" },
  { id: "ORD-10280", customer: "Initech Systems", product: "Zephyr Ergonomic Chair", amount: 2290, status: "Completed", date: "2026-07-01" },
  { id: "ORD-10279", customer: "Acme Corporation", product: "Aurora 4K Monitor", amount: 6240, status: "Completed", date: "2026-07-01" },
  { id: "ORD-10278", customer: "Globex Industries", product: "Nimbus Pro Headphones", amount: 2410, status: "Processing", date: "2026-06-30" },
];

export function formatCurrency(value: number) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toLocaleString()}`;
}

export function formatNumber(value: number) {
  return value.toLocaleString();
}