import { HardDrive, Layers, Database, AlertTriangle, RefreshCw, Package, CheckCircle } from 'lucide-react';
import { MOCK_STORAGE } from '../data/mockData';
import { AdminCard } from '../components/sharedUI';

export default function DataStorageTab() {
  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {MOCK_STORAGE.map((s, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 p-5 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{s.label}</span>
              <HardDrive className="w-4 h-4" style={{ color: s.color }} />
            </div>
            <p className="text-2xl font-bold dark:text-white">{s.used}<span className="text-sm font-normal text-gray-400 ml-1">{s.unit}</span></p>
            <p className="text-xs text-gray-400 mb-2">of {s.total}{s.unit}</p>
            <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5">
              <div className="h-1.5 rounded-full" style={{ width: `${(s.used / s.total) * 100}%`, backgroundColor: s.color }} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <AdminCard title="Pipeline Stages" subtitle="Raw → Cleaned → Structured" icon={Layers} iconColor="text-indigo-500">
          <div className="space-y-4">
            {[
              { stage: 'Raw Ingestion',     desc: 'Unprocessed scraped HTML, JSON, CSV data', count: '284 GB / 1.2M files',  color: 'bg-indigo-500',  pct: 57 },
              { stage: 'Cleaning & Dedup',  desc: 'Normalized, deduplicated records',         count: '97 GB / 890K records', color: 'bg-emerald-500', pct: 49 },
              { stage: 'Structured Output', desc: 'Schema-validated, indexed datasets',       count: '41 GB / 440K records', color: 'bg-orange-500',  pct: 41 },
              { stage: 'Model Artifacts',   desc: 'Trained weights, evaluation data',         count: '8 GB / 12 models',     color: 'bg-purple-500',  pct: 16 },
            ].map((s, i) => (
              <div key={i} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium dark:text-white">{s.stage}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{s.count}</span>
                </div>
                <p className="text-xs text-gray-400 mb-2">{s.desc}</p>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                  <div className={`${s.color} h-1.5 rounded-full`} style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard title="Storage Operations" subtitle="Manage datasets" icon={Database} iconColor="text-emerald-500">
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[
              { label: 'Purge Raw (>90d)',   color: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-100 dark:border-red-800',                         icon: AlertTriangle },
              { label: 'Run Dedup Pass',     color: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-800',       icon: RefreshCw     },
              { label: 'Archive Structured', color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800', icon: Package       },
              { label: 'Validate Schema',    color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border-orange-100 dark:border-orange-800',       icon: CheckCircle   },
            ].map((btn, i) => (
              <button key={i} className={`flex items-center gap-2 p-3 rounded-lg border text-sm font-medium transition-all hover:shadow-sm ${btn.color}`}>
                <btn.icon className="w-4 h-4" />{btn.label}
              </button>
            ))}
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Quick Stats</p>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-300">Total files</span><span className="font-medium dark:text-white">2.54M</span></div>
              <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-300">Duplicates found</span><span className="font-medium text-amber-500">12,430</span></div>
              <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-300">Schema violations</span><span className="font-medium text-red-500">342</span></div>
              <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-300">Last cleanup</span><span className="font-medium dark:text-white">2 days ago</span></div>
            </div>
          </div>
        </AdminCard>
      </div>
    </>
  );
}