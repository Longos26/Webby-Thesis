import { Play, Database, Network, AlertTriangle, Globe, Terminal, HardDrive, Cpu } from 'lucide-react';
import { MOCK_SCRAPING_JOBS, MOCK_PROXY_POOLS, MOCK_STORAGE, MOCK_AI_MODELS, MOCK_LOGS } from '../data/mockData';
import { logConfig } from '../data/config';
import { StatsCard, AdminCard, StatusBadge, ProgressBar, DropdownMenu } from '../components/sharedUI';

export default function OverviewTab({ onDownloadScrapingJobs, onDownloadProxies }) {
  const totalRecords       = MOCK_SCRAPING_JOBS.reduce((s, j) => s + j.records, 0);
  const totalErrors        = MOCK_SCRAPING_JOBS.reduce((s, j) => s + j.errors, 0);
  const totalActiveProxies = MOCK_PROXY_POOLS.reduce((s, p) => s + p.active, 0);
  const avgProxySuccess    = (MOCK_PROXY_POOLS.reduce((s, p) => s + p.successRate, 0) / MOCK_PROXY_POOLS.length).toFixed(1);

  return (
    <>
      {/* Top stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Active Jobs"    value={MOCK_SCRAPING_JOBS.filter(j => j.status === 'running').length} icon={Play}          color="bg-emerald-500" sub="Currently running" />
        <StatsCard title="Total Records"  value={totalRecords.toLocaleString()}                                  icon={Database}      color="bg-indigo-500"  sub="Across all jobs" />
        <StatsCard title="Active Proxies" value={totalActiveProxies}                                             icon={Network}       color="bg-purple-500"  sub={`${avgProxySuccess}% avg success`} />
        <StatsCard title="Total Errors"   value={totalErrors}                                                    icon={AlertTriangle} color="bg-red-500"     sub="Needs attention" />
      </div>

      {/* Job overview + Recent logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <AdminCard title="Job Status Overview" subtitle="All scraping jobs at a glance" icon={Globe} iconColor="text-indigo-500" action={<DropdownMenu onDownload={onDownloadScrapingJobs} />}>
          <div className="space-y-3">
            {MOCK_SCRAPING_JOBS.map(job => (
              <div key={job.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-700">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <StatusBadge status={job.status} />
                    <span className="text-sm font-medium dark:text-white truncate">{job.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{job.target}</span>
                    <span className="flex items-center gap-1"><Database className="w-3 h-3" />{job.records.toLocaleString()}</span>
                    {job.errors > 0 && <span className="flex items-center gap-1 text-red-500"><AlertTriangle className="w-3 h-3" />{job.errors}</span>}
                  </div>
                  {job.status === 'running' && (
                    <div className="mt-1.5">
                      <ProgressBar value={job.progress} color="bg-emerald-500" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard title="Recent Log Events" subtitle="Latest activity across all jobs" icon={Terminal} iconColor="text-indigo-500">
          <div className="font-mono text-xs space-y-1.5 bg-gray-950 dark:bg-gray-900 rounded-xl p-4 border border-gray-800">
            {MOCK_LOGS.map((log, i) => (
              <div key={i} className={`flex gap-3 items-start p-2 rounded-lg ${logConfig[log.level]?.bg || ''}`}>
                <span className="text-gray-500 flex-shrink-0">{log.time}</span>
                <span className={`uppercase font-bold flex-shrink-0 w-12 ${logConfig[log.level]?.color}`}>[{log.level}]</span>
                <span className="text-gray-300 flex-1 truncate">{log.msg}</span>
              </div>
            ))}
          </div>
        </AdminCard>
      </div>

      {/* Proxy health + Storage & Model health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <AdminCard title="Proxy Pool Health" subtitle="Regional proxy status" icon={Network} iconColor="text-purple-500" action={<DropdownMenu onDownload={onDownloadProxies} />}>
          <div className="space-y-3">
            {MOCK_PROXY_POOLS.map((pool, i) => (
              <div key={i} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-700">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold dark:text-white">{pool.region}</span>
                  <span className={`text-xs font-semibold ${pool.successRate >= 98 ? 'text-emerald-500' : pool.successRate >= 95 ? 'text-amber-500' : 'text-red-500'}`}>{pool.successRate}% success</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs mb-2">
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg py-1.5"><p className="font-bold text-emerald-600">{pool.active}</p><p className="text-gray-500">Active</p></div>
                  <div className="bg-red-50 dark:bg-red-900/20 rounded-lg py-1.5"><p className="font-bold text-red-600">{pool.banned}</p><p className="text-gray-500">Banned</p></div>
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg py-1.5"><p className="font-bold text-indigo-600">{(pool.requests / 1000).toFixed(1)}k</p><p className="text-gray-500">Reqs</p></div>
                </div>
                <ProgressBar value={(pool.active / pool.total) * 100} color="bg-indigo-500" />
                <p className="text-xs text-gray-400 mt-1">{pool.active}/{pool.total} proxies active</p>
              </div>
            ))}
          </div>
        </AdminCard>

        <div className="space-y-4">
          <AdminCard title="Storage Overview" subtitle="Data pipeline usage" icon={HardDrive} iconColor="text-orange-500">
            <div className="space-y-3">
              {MOCK_STORAGE.map((s, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600 dark:text-gray-300 font-medium">{s.label}</span>
                    <span className="text-gray-400">{s.used}{s.unit} / {s.total}{s.unit}</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5">
                    <div className="h-1.5 rounded-full transition-all duration-500" style={{ width: `${(s.used / s.total) * 100}%`, backgroundColor: s.color }} />
                  </div>
                </div>
              ))}
            </div>
          </AdminCard>

          <AdminCard title="AI Model Health" subtitle="Extraction model status" icon={Cpu} iconColor="text-indigo-500">
            <div className="space-y-2">
              {MOCK_AI_MODELS.map((model, i) => (
                <div key={i} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div>
                    <p className="text-xs font-medium dark:text-white">{model.name}</p>
                    <p className="text-xs text-gray-400">{model.version}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-semibold ${model.accuracy >= 95 ? 'text-emerald-500' : model.accuracy >= 85 ? 'text-amber-500' : 'text-red-500'}`}>{model.accuracy}%</span>
                    <StatusBadge status={model.status} />
                  </div>
                </div>
              ))}
            </div>
          </AdminCard>
        </div>
      </div>
    </>
  );
}