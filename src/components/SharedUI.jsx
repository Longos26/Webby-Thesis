import { useState } from 'react';
import { MoreHorizontal, Download } from 'lucide-react';
import { statusConfig } from '../data/config';

// ─── DropdownMenu ─────────────────────────────────────────────────────────────
export const DropdownMenu = ({ onDownload }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      >
        <MoreHorizontal className="w-4 h-4" />
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg shadow-lg z-10">
          <button
            onClick={() => { onDownload?.(); setIsOpen(false); }}
            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <Download className="w-4 h-4 mr-2" />Download as Excel
          </button>
        </div>
      )}
    </div>
  );
};

// ─── StatusBadge ──────────────────────────────────────────────────────────────
export const StatusBadge = ({ status }) => {
  const cfg = statusConfig[status] || statusConfig.stopped;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}></span>
      {cfg.label}
    </span>
  );
};

// ─── ProgressBar ──────────────────────────────────────────────────────────────
export const ProgressBar = ({ value, color = 'bg-indigo-500' }) => (
  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5">
    <div
      className={`${color} h-1.5 rounded-full transition-all duration-500`}
      style={{ width: `${Math.min(value, 100)}%` }}
    />
  </div>
);

// ─── StatsCard ────────────────────────────────────────────────────────────────
export const StatsCard = ({ title, value, icon: Icon, color, sub }) => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-700 group relative overflow-hidden">
    <div className={`absolute inset-x-0 top-0 h-1 ${color} opacity-80 group-hover:opacity-100 transition-opacity`}></div>
    <div className="p-5 flex flex-col">
      <div className={`p-2 rounded-lg ${color} bg-opacity-10 w-fit mb-3`}>
        <Icon className={`${color.replace('bg-', 'text-')} w-5 h-5`} />
      </div>
      <h3 className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wider">{title}</h3>
      <p className="text-2xl font-bold dark:text-white mt-1">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  </div>
);

// ─── AdminCard ────────────────────────────────────────────────────────────────
export const AdminCard = ({ title, subtitle, icon: Icon, iconColor = 'text-indigo-500', children, action, className = '' }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col ${className}`}>
    <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700">
      <div className="flex items-center gap-2">
        {Icon && <Icon className={`w-5 h-5 ${iconColor}`} />}
        <div>
          <h2 className="text-base font-semibold dark:text-white">{title}</h2>
          {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
    <div className="p-5 flex-1">{children}</div>
  </div>
);