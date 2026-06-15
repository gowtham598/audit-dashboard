import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { LayoutDashboard, FileText } from 'lucide-react';

const Sidebar = () => {
  const { role } = useSelector((state) => state.auth);

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      isActive
        ? 'bg-slate-950 text-white shadow-sm'
        : 'text-slate-600 hover:bg-white hover:text-slate-950 border border-transparent hover:border-slate-200'
    }`;

  return (
    <aside className="hidden w-64 flex-col gap-2 border-r border-slate-200 bg-slate-50 p-4 md:flex">
      <nav className="flex flex-col gap-2">
        {role === 'ADMIN' && (
          <NavLink to="/" className={linkClasses}>
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-semibold text-sm">Overview</span>
          </NavLink>
        )}
        
        <NavLink to="/logs" className={linkClasses}>
          <FileText className="w-5 h-5" />
          <span className="font-semibold text-sm">Audit Trail</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
