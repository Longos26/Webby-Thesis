import { useState, useMemo } from 'react';
import { Play, Pause, Square, Settings, Globe, Database, Clock, RefreshCw, AlertTriangle, XCircle } from 'lucide-react';
import { MOCK_SCRAPING_JOBS } from '../data/mockData';
import { StatsCard, AdminCard, StatusBadge, ProgressBar, DropdownMenu } from '../components/sharedUI';

export default function ScrapingJobsTab({ onDownload }) {
  const [jobFilter, setJobFilter] = useState('all');

  const filteredJobs = useMemo(() =>
    jobFilter === 'all' ? MOCK_SCRAPING_JOBS : MOCK_SCRAPING_JOBS.filter(j => j.status === jobFilter),
    [jobFilter]
  );

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Active Jobs"   value={MOCK_SCRAPING_JOBS.filter(j => j.status === 'running').length}          color="bg-emerald-500" icon={Play}     />
        <StatsCard title="Paused"        value={MOCK_SCRAPING_JOBS.filter(j => j.status === 'paused').length}           color="bg-amber-500"   icon={Pause}   />
        <StatsCard title="Errors"        value={MOCK_SCRAPING_JOBS.filter(j => j.status === 'error').length}            color="bg-red-500"     icon={XCircle} />
        <StatsCard title="Total Records" value={MOCK_SCRAPING_JOBS.reduce((s, j) => s + j.records, 0).toLocaleString()} color="bg-indigo-500"  icon={Database}/>
      </div>

      <AdminCard
        title="Scraping Job Manager"
        subtitle="Start, pause, stop, and schedule crawlers"
        icon={Globe}
        iconColor="text-indigo-500"
        action={
          <div className="flex gap-2">
            <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
              {['all', 'running', 'paused', 'error'].map(f => (
                <button
                  key={f}
                  onClick={() => setJobFilter(f)}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                    jobFilter === f ? 'bg-white dark:bg-gray-600 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500 text-white rounded-lg text-xs font-medium hover:bg-indigo-600 transition-colors">
              <Play className="w-3.5 h-3.5" /> New Job
            </button>
            <DropdownMenu onDownload={onDownload} />
          </div>
        }
      >
        <div className="space-y-3">
          {filteredJobs.map(job => (
            <div key={job.id} className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-700 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <StatusBadge status={job.status} />
                  <span className="text-sm font-semibold dark:text-white truncate">{job.name}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{job.target}</span>
                  <span className="flex items-center gap-1"><Database className="w-3 h-3" />{job.records.toLocaleString()} records</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.schedule}</span>
                  <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3" />{job.lastRun}</span>
                  {job.errors > 0 && <span className="flex items-center gap-1 text-red-500"><AlertTriangle className="w-3 h-3" />{job.errors} errors</span>}
                </div>
                {job.status === 'running' && (
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Progress</span><span>{job.progress}%</span></div>
                    <ProgressBar value={job.progress} color="bg-emerald-500" />
                  </div>
                )}
              </div>
              <div className="flex gap-1.5 flex-shrink-0">
                <button className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 hover:bg-emerald-200 transition-colors" title="Start"><Play className="w-3.5 h-3.5" /></button>
                <button className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 hover:bg-amber-200 transition-colors" title="Pause"><Pause className="w-3.5 h-3.5" /></button>
                <button className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 hover:bg-red-200 transition-colors" title="Stop"><Square className="w-3.5 h-3.5" /></button>
                <button className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 transition-colors" title="Settings"><Settings className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
          {filteredJobs.length === 0 && (
            <div className="text-center py-10 text-gray-400 dark:text-gray-500">
              <Globe className="mx-auto w-8 h-8 mb-2 opacity-40" />
              <p className="text-sm">No jobs match the current filter</p>
            </div>
          )}
        </div>
      </AdminCard>
    </>
  );
}