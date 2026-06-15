import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchLogs,
  searchLogs,
  deleteLog,
  setFilters,
  setSearchKeyword,
  resetFilters,
} from '../store/logSlice';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import LogTable from '../components/LogTable';
import { FileSpreadsheet, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';

const Logs = () => {
  const dispatch = useDispatch();
  const {
    logs,
    currentPage,
    totalPages,
    totalElements,
    isLoading,
    isDeleting,
    error,
    filters,
    searchKeyword,
    isSearchActive,
  } = useSelector((state) => state.logs);
  const { role } = useSelector((state) => state.auth);

  useEffect(() => {
    loadLogs(0);
  }, [dispatch, filters]);

  const loadLogs = (page = 0) => {
    if (isSearchActive && searchKeyword) {
      dispatch(searchLogs({ keyword: searchKeyword, page, size: 10 }));
    } else {
      dispatch(fetchLogs({ page, size: 10, filters }));
    }
  };

  const handleSearch = (keyword) => {
    dispatch(setSearchKeyword(keyword));
    if (keyword) {
      dispatch(searchLogs({ keyword, page: 0, size: 10 }));
    } else {
      dispatch(fetchLogs({ page: 0, size: 10, filters }));
    }
  };

  const handleFilterChange = (updatedFilters) => {
    dispatch(setFilters(updatedFilters));
  };

  const handleResetFilters = () => {
    dispatch(resetFilters());
    dispatch(fetchLogs({ page: 0, size: 10, filters: {} }));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to permanently delete this audit log record?')) {
      dispatch(deleteLog(id));
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      loadLogs(newPage);
    }
  };

  const handleRefresh = () => {
    loadLogs(currentPage);
  };

  return (
    <div className="flex flex-col gap-6 p-6 select-none text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-teal-700" />
            <span>Audit Trail Ledger</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse, search, and audit system records ({totalElements.toLocaleString()} total items)
          </p>
        </div>
        
        <button
          onClick={handleRefresh}
          disabled={isLoading || isDeleting}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700 disabled:cursor-not-allowed disabled:text-slate-300 self-start sm:self-auto"
          title="Refresh ledger records"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-teal-700' : ''}`} />
          <span>Sync Ledger</span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-800">
          {error}
        </div>
      )}

      {/* Control Area */}
      <div className="flex flex-col gap-4">
        <SearchBar onSearch={handleSearch} initialValue={searchKeyword} />
        <FilterPanel
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
        />
      </div>

      {/* Primary Log Ledger Table */}
      <LogTable
        logs={logs}
        isLoading={isLoading || isDeleting}
        role={role}
        onDelete={handleDelete}
      />

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-xs select-none">
          <span className="text-slate-500 font-semibold">
            Showing Page <span className="text-slate-950 font-black">{currentPage + 1}</span> of{' '}
            <span className="text-slate-950 font-black">{totalPages}</span>
          </span>

          <div className="flex gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 0 || isLoading}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-slate-300 disabled:pointer-events-none disabled:text-slate-300"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages - 1 || isLoading}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-slate-300 disabled:pointer-events-none disabled:text-slate-300"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Logs;
