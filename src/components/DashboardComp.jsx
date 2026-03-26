import { useState } from 'react';
import * as XLSX from 'xlsx';
import {
  Globe, Clock, BarChart2, Database, Cpu,
  Network, Terminal, Lock, Upload, 
  Activity, Shield, Zap, Server
} from 'lucide-react';

// ── Data ──────────────────────────────────────────────────────────────────────
import { MOCK_SCRAPING_JOBS, MOCK_PROXY_POOLS } from '../data/mockData';

// ── Tab views ─────────────────────────────────────────────────────────────────
import OverviewTab      from '../tabs/OverviewTab';
import ScrapingJobsTab  from '../tabs/ScrapingJobsTab';
import DataStorageTab   from '../tabs/DataStorageTab';
import AIModelsTab      from '../tabs/AiTab';
import LogsTab          from '../tabs/LogsTab';
import AccessControlTab from '../tabs/AccessControlTab';
import ExportTab        from '../tabs/DataaExportTab';

// ─── Tabs config ──────────────────────────────────────────────────────────────
const TABS = [
  { id: 'overview', label: 'Overview',        icon: BarChart2, color: 'from-blue-500 to-cyan-500' },
  { id: 'scraping', label: 'Scraping Jobs',   icon: Globe,     color: 'from-emerald-500 to-teal-500' },
  { id: 'storage',  label: 'Data Storage',    icon: Database,  color: 'from-purple-500 to-pink-500' },
  { id: 'models',   label: 'AI Models',       icon: Cpu,       color: 'from-orange-500 to-red-500' },
  { id: 'logs',     label: 'Logs',            icon: Terminal,  color: 'from-gray-600 to-gray-800' },
  { id: 'rbac',     label: 'Access Control',  icon: Lock,      color: 'from-amber-500 to-orange-500' },
  { id: 'export',   label: 'Export',          icon: Upload,    color: 'from-rose-500 to-pink-500' },
];

// ─── Excel helpers ────────────────────────────────────────────────────────────
const makeExcel = (rows, sheet, file) => {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), sheet);
  XLSX.writeFile(wb, file);
};

const handleDownloadScrapingJobs = () =>
  makeExcel(
    MOCK_SCRAPING_JOBS.map(j => ({ Name: j.name, Status: j.status, Target: j.target, Records: j.records, Errors: j.errors, Schedule: j.schedule })),
    'Scraping Jobs', 'scraping_jobs.xlsx'
  );

const handleDownloadProxies = () =>
  makeExcel(
    MOCK_PROXY_POOLS.map(p => ({ Region: p.region, Total: p.total, Active: p.active, Banned: p.banned, Requests: p.requests, Success_Rate: `${p.successRate}%` })),
    'Proxy Pools', 'proxy_pools.xlsx'
  );

// ─── Main Component ───────────────────────────────────────────────────────────
export default function DashboardComp() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">

      <div className="relative mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl xl:max-w-[90rem] 2xl:max-w-[96rem] py-6 lg:py-8">

        {/* Header */}
        <div className="relative mb-8 lg:mb-10">
          {/* Optional thin accent line - kept but can be removed */}
          <div className="absolute inset-x-0 -top-4 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/80 dark:border-gray-800/80 p-6 lg:p-8 hover:shadow-xl transition-shadow duration-300">
            
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl shadow-lg">
                <Globe className="w-8 h-8 lg:w-10 lg:h-10 text-white" />
              </div>
              
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-gray-100 dark:to-gray-400 bg-clip-text text-transparent">
                    Scraping Dashboard
                  </h1>
                  <span className="px-2.5 py-1 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full border border-green-200 dark:border-green-800">
                    LIVE
                  </span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm lg:text-base mt-1 flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Enterprise Web Intelligence Platform • Real-time monitoring
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-sm font-medium text-gray-600 dark:text-gray-300">System Online</span>
              </div>
              
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5" />
                <span className="font-medium text-sm lg:text-base">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="relative mb-8 lg:mb-10">
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl p-2 rounded-xl border border-gray-200/80 dark:border-gray-800/80 shadow-lg">
            <div className="absolute inset-x-4 -top-px h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
            
            <div className="flex flex-wrap gap-1.5">
              {TABS.map(tab => {
                const isActive = activeTab === tab.id;
                const Icon = tab.icon;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      relative flex items-center gap-2.5 px-4 py-3 rounded-lg text-sm font-medium
                      transition-all duration-300 overflow-hidden group
                      ${isActive 
                        ? 'text-white shadow-lg scale-[1.02]' 
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100/80 dark:hover:bg-gray-800/50'
                      }
                    `}
                  >
                    {isActive && (
                      <div className={`absolute inset-0 bg-gradient-to-r ${tab.color} opacity-90`} />
                    )}
                    
                    <div className="absolute inset-0 bg-gray-900/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <Icon className={`
                      relative z-10 w-5 h-5 transition-transform duration-300
                      ${isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400 group-hover:scale-110'}
                    `} />
                    
                    <span className="relative z-10 whitespace-nowrap">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="relative">
          <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-200/90 dark:border-gray-800/90 p-6 lg:p-8 xl:p-10 min-h-[60vh] hover:shadow-2xl transition-shadow duration-300">
            
            <div className="absolute top-0 inset-x-6 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
            
            <div className="relative">
              {activeTab === 'overview' && (
                <OverviewTab 
                  onDownloadScrapingJobs={handleDownloadScrapingJobs} 
                  onDownloadProxies={handleDownloadProxies} 
                />
              )}
              {activeTab === 'scraping' && (
                <ScrapingJobsTab onDownload={handleDownloadScrapingJobs} />
              )}
              {activeTab === 'storage'  && <DataStorageTab />}
              {activeTab === 'models'   && <AIModelsTab />}
              {activeTab === 'proxy'    && (
                <ProxyNetworkTab onDownload={handleDownloadProxies} />
              )}
              {activeTab === 'logs'     && <LogsTab />}
              {activeTab === 'rbac'     && <AccessControlTab />}
              {activeTab === 'export'   && <ExportTab />}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-between items-center text-xs text-gray-500 dark:text-gray-500 px-4">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Server className="w-3.5 h-3.5" />
              System Status: <span className="text-green-600 dark:text-green-400 font-medium">Operational</span>
            </span>
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" />
              Response Time: <span className="font-medium">124ms</span>
            </span>
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
              Security: <span className="font-medium">Active</span>
            </span>
          </div>
          <div>
            © {new Date().getFullYear()} Scraping Dashboard v2.0
          </div>
        </div>
      </div>
    </div>
  );
}