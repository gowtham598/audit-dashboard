import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import { logoutUser } from '../store/authSlice';
import { Database, FileText, LayoutDashboard, LogOut, Shield, User } from 'lucide-react';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { username, role } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logoutUser()).then(() => {
      navigate('/login');
    });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-slate-950 p-2 text-white">
            <Shield className="w-5 h-5" />
          </div>
          <span className="font-black text-lg tracking-tight text-slate-950">
            SecureAudit
          </span>
          <span className="ml-3 hidden items-center gap-1.5 rounded-md border border-teal-200 bg-teal-50 px-2 py-1 text-[11px] font-bold uppercase text-teal-700 sm:flex">
            <Database className="h-3.5 w-3.5" />
            Spring API
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-2 pr-3 sm:flex">
            <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-md bg-white text-slate-500 ring-1 ring-slate-200">
              <User className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold text-slate-800 leading-none">{username || 'Guest'}</span>
              <span className={`text-[10px] font-black mt-0.5 leading-none ${
                role === 'ADMIN' ? 'text-rose-700' : 'text-emerald-700'
              }`}>
                {role || 'USER'}
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
      <nav className="flex gap-2 overflow-x-auto border-t border-slate-100 px-4 py-2 md:hidden">
        {role === 'ADMIN' && (
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold ${isActive ? 'bg-slate-950 text-white' : 'text-slate-600'}`
            }
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Overview</span>
          </NavLink>
        )}
        <NavLink
          to="/logs"
          className={({ isActive }) =>
            `flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold ${isActive ? 'bg-slate-950 text-white' : 'text-slate-600'}`
          }
        >
          <FileText className="h-4 w-4" />
          <span>Audit Trail</span>
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
