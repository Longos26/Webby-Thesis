import { Upload, Filter, FileText, Code, Database, Globe, Download } from 'lucide-react';
import { AdminCard } from '../components/sharedUI';

export default function ExportTab() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Dataset Export System */}
      <AdminCard title="Dataset Export System" subtitle="Export structured datasets in multiple formats" icon={Upload} iconColor="text-indigo-500">
        <div className="space-y-3">
          {[
            { format: 'CSV',   icon: FileText, color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400', desc: 'Comma-separated, compatible with Excel & BI tools' },
            { format: 'JSON',  icon: Code,     color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400',     desc: 'Nested structure, ideal for APIs and pipelines' },
            { format: 'Excel', icon: FileText, color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400', desc: 'Multi-sheet .xlsx with charts and formatting' },
            { format: 'SQL',   icon: Database, color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',     desc: 'INSERT statements or schema dump for databases' },
            { format: 'API',   icon: Globe,    color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',     desc: 'REST endpoint for programmatic access' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <span className={`p-2 rounded-lg ${item.color}`}><item.icon className="w-4 h-4" /></span>
                <div>
                  <p className="text-sm font-semibold dark:text-white">{item.format}</p>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
              </div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500 text-white rounded-lg text-xs font-medium hover:bg-indigo-600 transition-colors">
                <Download className="w-3 h-3" />Export
              </button>
            </div>
          ))}
        </div>
      </AdminCard>

      {/* Export Configuration */}
      <AdminCard title="Export Configuration" subtitle="Filter and configure what data to export" icon={Filter} iconColor="text-orange-500">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Dataset</label>
            <select className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-sm dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>All Products (440K records)</option>
              <option>E-Commerce Prices (128K records)</option>
              <option>Product Reviews (53K records)</option>
              <option>News Articles (32K records)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Date Range</label>
            <div className="grid grid-cols-2 gap-2">
              <input type="date" className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-sm dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <input type="date" className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-sm dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Fields to Include</label>
            <div className="grid grid-cols-2 gap-2">
              {['product_name', 'price', 'rating', 'sku', 'description', 'url', 'scraped_at', 'source'].map(f => (
                <label key={f} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-indigo-500" />
                  <span className="font-mono">{f}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="pt-2 border-t border-gray-100 dark:border-gray-700 flex gap-2">
            <button className="flex-1 py-2.5 bg-indigo-500 text-white rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors flex items-center justify-center gap-2">
              <Download className="w-4 h-4" />Generate Export
            </button>
            <button className="px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
              Schedule
            </button>
          </div>
        </div>
      </AdminCard>
    </div>
  );
}