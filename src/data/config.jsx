// ─── Status & Log Config ────────────────────────────────────────────────────

export const statusConfig = {
  running:      { label: 'Running',      color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30', dot: 'bg-emerald-400 animate-pulse' },
  paused:       { label: 'Paused',       color: 'text-amber-500',   bg: 'bg-amber-100 dark:bg-amber-900/30',     dot: 'bg-amber-400' },
  queued:       { label: 'Queued',       color: 'text-indigo-500',  bg: 'bg-indigo-100 dark:bg-indigo-900/30',   dot: 'bg-indigo-400' },
  error:        { label: 'Error',        color: 'text-red-500',     bg: 'bg-red-100 dark:bg-red-900/30',         dot: 'bg-red-400 animate-pulse' },
  stopped:      { label: 'Stopped',      color: 'text-gray-500',    bg: 'bg-gray-100 dark:bg-gray-700',          dot: 'bg-gray-400' },
  active:       { label: 'Active',       color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30', dot: 'bg-emerald-400' },
  training:     { label: 'Training',     color: 'text-indigo-500',  bg: 'bg-indigo-100 dark:bg-indigo-900/30',   dot: 'bg-indigo-400 animate-pulse' },
  needs_update: { label: 'Needs Update', color: 'text-amber-500',   bg: 'bg-amber-100 dark:bg-amber-900/30',     dot: 'bg-amber-400' },
};

export const logConfig = {
  info:    { color: 'text-indigo-500',  bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
  warn:    { color: 'text-amber-500',   bg: 'bg-amber-50 dark:bg-amber-900/20' },
  error:   { color: 'text-red-500',     bg: 'bg-red-50 dark:bg-red-900/20' },
  success: { color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
};