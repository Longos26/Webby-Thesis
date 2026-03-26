import { Cpu, Map, Zap, RefreshCw, Settings } from 'lucide-react';
import { MOCK_AI_MODELS, MOCK_FIELD_MAPPINGS } from '../data/mockData';
import { AdminCard, StatusBadge } from '../components/sharedUI';

export default function AIModelsTab() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Model Training Panel */}
      <AdminCard
        title="Model Training Panel"
        subtitle="Manage and retrain AI extraction models"
        icon={Cpu}
        iconColor="text-indigo-500"
        action={
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500 text-white rounded-lg text-xs font-medium hover:bg-indigo-600 transition-colors">
            <Zap className="w-3.5 h-3.5" />Train New
          </button>
        }
      >
        <div className="space-y-3">
          {MOCK_AI_MODELS.map((model, i) => (
            <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-sm font-semibold dark:text-white">{model.name}</p>
                  <p className="text-xs text-gray-400">{model.version} · {model.samples.toLocaleString()} samples</p>
                </div>
                <StatusBadge status={model.status} />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500">Accuracy</span>
                    <span className={`font-medium ${model.accuracy >= 95 ? 'text-emerald-500' : model.accuracy >= 85 ? 'text-amber-500' : 'text-red-500'}`}>{model.accuracy}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full ${model.accuracy >= 95 ? 'bg-emerald-500' : model.accuracy >= 85 ? 'bg-amber-500' : 'bg-red-500'}`}
                      style={{ width: `${model.accuracy}%` }}
                    />
                  </div>
                </div>
                <div className="flex gap-1">
                  <button className="p-1.5 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 hover:bg-indigo-200 transition-colors" title="Retrain"><RefreshCw className="w-3.5 h-3.5" /></button>
                  <button className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 transition-colors" title="Settings"><Settings className="w-3.5 h-3.5" /></button>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-2">Last trained: {model.lastTrained}</p>
            </div>
          ))}
        </div>
      </AdminCard>

      {/* AI-Driven Field Mapping */}
      <AdminCard
        title="AI-Driven Field Mapping"
        subtitle="Automated field identification from scraped pages"
        icon={Map}
        iconColor="text-orange-500"
        action={
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-500 text-white rounded-lg text-xs font-medium hover:bg-orange-600 transition-colors">
            <Zap className="w-3.5 h-3.5" />Run Mapping
          </button>
        }
      >
        <div className="space-y-2">
          <div className="grid grid-cols-4 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider pb-2 border-b border-gray-100 dark:border-gray-700">
            <span>Field</span><span>CSS Selector</span><span>Model</span><span className="text-right">Conf.</span>
          </div>
          {MOCK_FIELD_MAPPINGS.map((f, i) => (
            <div key={i} className={`grid grid-cols-4 gap-2 p-2.5 rounded-lg text-xs ${i % 2 === 0 ? 'bg-gray-50 dark:bg-gray-700/30' : ''}`}>
              <span className="font-mono font-medium text-indigo-600 dark:text-indigo-400">{f.field}</span>
              <span className="text-gray-500 truncate font-mono text-xs">{f.source}</span>
              <span className="text-gray-600 dark:text-gray-300 truncate">{f.model.split(' ')[0]}</span>
              <span className={`text-right font-semibold ${f.confidence >= 95 ? 'text-emerald-500' : f.confidence >= 80 ? 'text-amber-500' : 'text-red-500'}`}>{f.confidence}%</span>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-800">
          <p className="text-xs text-indigo-700 dark:text-indigo-300 font-medium">Auto-detect new fields</p>
          <p className="text-xs text-indigo-500 mt-1">Upload a sample page to have the AI identify and map new extraction fields automatically.</p>
          <button className="mt-2 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline">Upload Sample Page →</button>
        </div>
      </AdminCard>
    </div>
  );
}