import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAnalyticsSummary } from '../store/analyticsSlice';
import AnalyticsCards from '../components/AnalyticsCards';
import LogTable from '../components/LogTable';
import api from '../store/api';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';
import { ShieldCheck, BarChart3, Clock, Activity } from 'lucide-react';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { summary, isLoading: analyticsLoading, error: analyticsError } = useSelector((state) => state.analytics);
  const { role, token, username } = useSelector((state) => state.auth);
  
  const [recentLogs, setRecentLogs] = useState([]);
  const [recentLoading, setRecentLoading] = useState(false);
  const [recentError, setRecentError] = useState(null);

  useEffect(() => {
    dispatch(fetchAnalyticsSummary());
    
    // Fetch top 5 recent logs
    const fetchRecent = async () => {
      setRecentLoading(true);
      setRecentError(null);
      try {
        const response = await api.get('/logs/recent');
        setRecentLogs(response.data || []);
      } catch (e) {
        setRecentError('Recent audit records could not be loaded from the backend.');
      } finally {
        setRecentLoading(false);
      }
    };

    if (token) {
      fetchRecent();
    }
  }, [dispatch, token]);

  // Format charts data
  const severityData = [
    { name: 'Low', count: summary.severityCounts?.LOW || 0, color: '#10b981' },
    { name: 'Medium', count: summary.severityCounts?.MEDIUM || 0, color: '#f59e0b' },
    { name: 'High', count: summary.severityCounts?.HIGH || 0, color: '#f43f5e' },
  ];

  const statusData = [
    { name: 'Success', value: summary.statusCounts?.SUCCESS || 0 },
    { name: 'Failed', value: summary.statusCounts?.FAILED || 0 },
  ];

  const STATUS_COLORS = ['#10b981', '#f43f5e'];

  return (
    <div className="flex flex-col gap-6 p-6 select-none text-left">
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-2.5 py-1 text-[11px] font-bold uppercase text-teal-700">
              <Activity className="h-3.5 w-3.5" />
              Live Audit Monitor
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-950">Security Command Center</h1>
            <p className="mt-1 text-sm text-slate-500">Signed in as {username || 'user'} with {role || 'USER'} access.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            <div className="rounded-md bg-slate-50 px-4 py-3">
              <p className="text-[11px] font-bold uppercase text-slate-500">Total Logs</p>
              <p className="mt-1 text-xl font-black text-slate-950">{(summary.totalLogs || 0).toLocaleString()}</p>
            </div>
            <div className="rounded-md bg-rose-50 px-4 py-3">
              <p className="text-[11px] font-bold uppercase text-rose-600">Failures</p>
              <p className="mt-1 text-xl font-black text-rose-700">{(summary.failedLogins || 0).toLocaleString()}</p>
            </div>
            <div className="rounded-md bg-amber-50 px-4 py-3">
              <p className="text-[11px] font-bold uppercase text-amber-700">Errors</p>
              <p className="mt-1 text-xl font-black text-amber-800">{(summary.errorCount || 0).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      <AnalyticsCards
        totalLogs={summary.totalLogs}
        failedLogins={summary.failedLogins}
        activeUsers={summary.activeUsers}
        errorCount={summary.errorCount}
      />

      {(analyticsError || recentError) && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-800">
          {analyticsError || recentError}
        </div>
      )}

      {/* Visual Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Severity Bar Chart */}
        <div className="lg:col-span-2 rounded-lg border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4 text-xs font-bold uppercase tracking-wide text-slate-600">
            <BarChart3 className="w-4 h-4 text-teal-600" />
            <span>Threat Severity Distribution</span>
          </div>
          
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={severityData}
                margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#cbd5e1',
                    borderRadius: '6px',
                    color: '#0f172a',
                    fontSize: '11px',
                  }}
                  cursor={{ fill: 'rgba(15, 23, 42, 0.04)' }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Pie Chart */}
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4 text-xs font-bold uppercase tracking-wide text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Audit Success vs Failures</span>
          </div>

          <div className="w-full h-48 flex items-center justify-center relative">
            {summary.totalLogs === 0 ? (
              <span className="text-slate-500 text-xs font-semibold">No data available</span>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={STATUS_COLORS[index % STATUS_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderColor: '#cbd5e1',
                      borderRadius: '6px',
                      color: '#0f172a',
                      fontSize: '11px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}

            {/* Total count center label */}
            {summary.totalLogs > 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Total</span>
                <span className="text-xl font-extrabold text-slate-950 mt-0.5">
                  {summary.totalLogs}
                </span>
              </div>
            )}
          </div>

          {/* Custom Legends */}
          <div className="flex justify-center gap-6 mt-4 text-xs font-semibold">
            <div className="flex items-center gap-1.5 text-emerald-700">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span>Success ({summary.statusCounts?.SUCCESS || 0})</span>
            </div>
            <div className="flex items-center gap-1.5 text-rose-700">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              <span>Failed ({summary.statusCounts?.FAILED || 0})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Logs List */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-slate-600 font-bold text-xs tracking-wide uppercase">
            <Clock className="w-4 h-4 text-slate-500" />
            <span>Recent System Audits</span>
          </div>
        </div>

        <LogTable
          logs={recentLogs}
          isLoading={recentLoading || analyticsLoading}
          role={role}
          onDelete={() => {}} // Disabled quick deletion from overview to preserve table layout
        />
      </div>
    </div>
  );
};

export default Dashboard;
