import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({ onSearch, initialValue = '' }) => {
  const [value, setValue] = useState(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value);
  };

  const handleClear = () => {
    setValue('');
    onSearch('');
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="flex-1 flex gap-2"
    >
      <div className="relative flex-1 group">
        <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-600 transition-colors">
          <Search className="w-4 h-4" />
        </div>
        
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search audit records using keywords (username, action, severity, IP)..."
          className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-950 placeholder-slate-400 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
        />

        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-700 p-0.5 rounded-md"
            title="Clear Search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <button
        type="submit"
        className="rounded-lg bg-slate-950 px-5 py-2.5 text-xs font-black text-white transition hover:bg-teal-700"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
