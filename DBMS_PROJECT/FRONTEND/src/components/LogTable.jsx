import React from 'react';
import { Trash2, AlertCircle } from 'lucide-react';

const LogTable = ({ logs, isLoading, role, onDelete }) => {
  const getSeverityClass = (severity) => {
    switch (severity?.toUpperCase()) {
      case 'HIGH':
        return 'badge-high';
      case 'MEDIUM':
        return 'badge-medium';
      case 'LOW':
      default:
        return 'badge-low';
    }
  };

  const getStatusClass = (status) => {
    return status?.toUpperCase() === 'SUCCESS' ? 'badge-success' : 'badge-failed';
  };

  const formatTimestamp = (timestampString) => {
    if (!timestampString) return 'N/A';
    try {
      const date = new Date(timestampString);
      return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
    } catch (e) {
      return timestampString;
    }
  };

  if (isLoading) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 rounded-lg border border-slate-200 bg-white">
        <div className="relative flex items-center justify-center">
          <div className="h-10 w-10 rounded-full border-4 border-teal-100 border-t-teal-700 animate-spin"></div>
        </div>
        <span className="text-sm text-slate-500 mt-4 font-semibold">Querying ledger records...</span>
      </div>
    );
  }

  if (!logs || logs.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 rounded-lg border border-slate-200 bg-white text-center px-4">
        <AlertCircle className="w-10 h-10 text-slate-400 mb-3" />
        <h3 className="text-slate-900 font-black">No audit logs found</h3>
        <p className="text-xs text-slate-500 max-w-sm mt-1">
          No records match the current filters. Adjust your search parameters or check back later.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-black text-slate-500 uppercase tracking-wide select-none">
              <th className="py-4 px-5">ID</th>
              <th className="py-4 px-5">Timestamp</th>
              <th className="py-4 px-5">Username</th>
              <th className="py-4 px-5">Action</th>
              <th className="py-4 px-5">Severity</th>
              <th className="py-4 px-5">Status</th>
              <th className="py-4 px-5">IP Address</th>
              {role === 'ADMIN' && <th className="py-4 px-5 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
            {logs.map((log) => (
              <tr 
                key={log.id} 
                className="hover:bg-slate-50 transition-colors group"
              >
                <td className="py-3 px-5 font-mono text-slate-500">#{log.id}</td>
                <td className="py-3 px-5 whitespace-nowrap text-slate-500">
                  {formatTimestamp(log.timestamp)}
                </td>
                <td className="py-3 px-5 font-bold text-slate-900">
                  {log.username || <span className="text-slate-400 italic">anonymous</span>}
                </td>
                <td className="py-3 px-5">
                  <span className="font-medium tracking-wide">
                    {log.action}
                  </span>
                </td>
                <td className="py-3 px-5">
                  <span className={getSeverityClass(log.severity)}>
                    {log.severity}
                  </span>
                </td>
                <td className="py-3 px-5">
                  <span className={getStatusClass(log.status)}>
                    {log.status}
                  </span>
                </td>
                <td className="py-3 px-5 font-mono text-slate-500">{log.ipAddress || 'unknown'}</td>
                
                {role === 'ADMIN' && (
                  <td className="py-3 px-5 text-right">
                    <button
                      onClick={() => onDelete(log.id)}
                      className="rounded-md border border-transparent p-1.5 text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                      title="Permanently Delete Log Record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LogTable;
