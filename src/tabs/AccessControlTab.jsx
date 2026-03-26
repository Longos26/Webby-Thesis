import { Lock, Shield, Settings, CheckCircle, XCircle } from 'lucide-react';
import { MOCK_RBAC } from '../data/mockData';
import { AdminCard } from '../components/sharedUI';

export default function AccessControlTab() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Role-Based Access Control */}
      <AdminCard
        title="Role-Based Access Control"
        subtitle="Manage roles for multi-admin teams"
        icon={Lock}
        iconColor="text-purple-500"
        action={
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-500 text-white rounded-lg text-xs font-medium hover:bg-purple-600 transition-colors">
            <Shield className="w-3.5 h-3.5" />Invite User
          </button>
        }
      >
        <div className="space-y-3">
          {MOCK_RBAC.map((role, i) => (
            <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-700">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${role.color}`}>{role.role}</span>
                  <span className="text-xs text-gray-500">{role.users} users</span>
                </div>
                <button className="p-1.5 rounded text-gray-400 hover:text-gray-600 transition-colors">
                  <Settings className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {role.permissions.map((perm, j) => (
                  <span key={j} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded text-xs font-mono">{perm}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </AdminCard>

      {/* Permission Matrix */}
      <AdminCard title="Permission Matrix" subtitle="What each role can access" icon={Shield} iconColor="text-indigo-500">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700">
                <th className="text-left pb-2 text-gray-400 font-semibold uppercase tracking-wider">Permission</th>
                {MOCK_RBAC.map((r, i) => (
                  <th key={i} className="pb-2 text-center text-gray-400 font-semibold uppercase tracking-wider">{r.role.split(' ')[0]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {['scraping', 'storage', 'models', 'proxy', 'logs', 'export', 'view', 'all'].map((perm, i) => (
                <tr key={i} className="border-b border-gray-50 dark:border-gray-700/50">
                  <td className="py-2 font-mono text-gray-600 dark:text-gray-300">{perm}</td>
                  {MOCK_RBAC.map((role, j) => (
                    <td key={j} className="py-2 text-center">
                      {role.permissions.includes(perm) || role.permissions.includes('all')
                        ? <CheckCircle className="w-3.5 h-3.5 text-emerald-500 mx-auto" />
                        : <XCircle className="w-3.5 h-3.5 text-gray-300 dark:text-gray-600 mx-auto" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>
    </div>
  );
}