import { useState, useMemo } from 'react';
import { Terminal, AlertCircle, AlertTriangle, XCircle, CheckCircle, RefreshCw } from 'lucide-react';
import { MOCK_LOGS } from '../data/mockData';
import { logConfig } from '../data/config';
import { StatsCard, AdminCard } from '../components/sharedUI';

export default function LogsTab() {
  const [logFilter, setLogFilter] = useState('all');

  const filteredLogs = useMemo(() =>
    logFilter === 'all' ? MOCK_LOGS : MOCK_LOGS.filter(l => l.level === logFilter),
    [logFilter]
  );

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Info Events"    value={MOCK_LOGS.filter(l => l.level === 'info').length}    color="bg-indigo-500"  icon={AlertCircle}   />
        <StatsCard title="Warnings"       value={MOCK_LOGS.filter(l => l.level === 'warn').length}    color="bg-amber-500"   icon={AlertTriangle} />
        <StatsCard title="Errors"         value={MOCK_LOGS.filter(l => l.level === 'error').length}   color="bg-red-500"     icon={XCircle}       />
        <StatsCard title="Success Events" value={MOCK_LOGS.filter(l => l.level === 'success').length} color="bg-emerald-500" icon={CheckCircle}   />
      </div>

      <AdminCard
        title="Job Log Stream"
        subtitle="Real-time logs with job statistics and error tracking"
        icon={Terminal}
        iconColor="text-indigo-500"
        action={
          <div className="flex gap-2">
            <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
              {['all', 'info', 'warn', 'error', 'success'].map(f => (
                <button
                  key={f}
                  onClick={() => setLogFilter(f)}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                    logFilter === f ? 'bg-white dark:bg-gray-600 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <button className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors" title="Refresh">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        }
      >
        <div className="font-mono text-xs space-y-1.5 bg-gray-950 dark:bg-gray-900 rounded-xl p-4 border border-gray-800">
          {filteredLogs.map((log, i) => (
            <div key={i} className={`flex gap-3 items-start p-2 rounded-lg ${logConfig[log.level]?.bg || ''}`}>
              <span className="text-gray-500 flex-shrink-0">{log.time}</span>
              <span className={`uppercase font-bold flex-shrink-0 w-12 ${logConfig[log.level]?.color}`}>[{log.level}]</span>
              <span className="text-indigo-400 flex-shrink-0 truncate max-w-[120px]">{log.job}</span>
              <span className="text-gray-300 flex-1">{log.msg}</span>
            </div>
          ))}
          {filteredLogs.length === 0 && (
            <div className="text-center py-8 text-gray-500">No {logFilter} events found</div>
          )}
        </div>
      </AdminCard>
    </>
  );
}