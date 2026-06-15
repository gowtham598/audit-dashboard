import React, { useState } from 'react';
import { Filter, RotateCcw } from 'lucide-react';

const FilterPanel = ({ filters, onFilterChange, onReset }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...localFilters, [name]: value };
    setLocalFilters(updated);
    onFilterChange(updated);
  };

  const handleReset = () => {
    setLocalFilters({
      username: '',
      action: '',
      severity: '',
      startDate: '',
      endDate: '',
    });
    onReset();
  };

  return (
    <div className="w-full rounded-lg border border-slate-200 bg-white p-4 flex flex-col gap-4 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 text-slate-600 font-bold text-xs tracking-wide uppercase select-none">
          <Filter className="w-3.5 h-3.5 text-teal-700" />
          <span>Refine Audit Logs</span>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition text-[10px] font-bold uppercase tracking-wide bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200"
          title="Reset all filter options"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
        {/* Username */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Username</label>
          <input
            type="text"
            name="username"
            value={localFilters.username}
            onChange={handleChange}
            placeholder="Filter by user..."
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-950 placeholder-slate-400 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        {/* Action */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Action</label>
          <input
            type="text"
            name="action"
            value={localFilters.action}
            onChange={handleChange}
            placeholder="e.g. USER_LOGIN"
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-950 placeholder-slate-400 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        {/* Severity */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Severity</label>
          <select
            name="severity"
            value={localFilters.severity}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          >
            <option value="">ALL SEVERITIES</option>
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>
        </div>

        {/* Start Date */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Start Date</label>
          <input
            type="date"
            name="startDate"
            value={localFilters.startDate}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        {/* End Date */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase tracking-wide text-slate-500">End Date</label>
          <input
            type="date"
            name="endDate"
            value={localFilters.endDate}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
