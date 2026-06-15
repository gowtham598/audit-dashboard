import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Database, KeyRound, Loader2, Mail, Shield, ShieldAlert, User } from 'lucide-react';
import { clearError, registerUser } from '../store/authSlice';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'USER',
  });
  const [success, setSuccess] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.username || !formData.email || !formData.password) return;
    dispatch(registerUser(formData)).then((action) => {
      if (!action.error) {
        setSuccess(true);
        setTimeout(() => navigate('/login'), 1200);
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 select-none">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl lg:grid-cols-[1fr_460px]">
        <section className="hidden bg-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border border-teal-400/30 bg-teal-400/10 px-3 py-1.5 text-xs font-bold uppercase text-teal-200">
              <Database className="h-4 w-4" />
              PostgreSQL Connected
            </div>
            <h1 className="mt-8 max-w-xl text-4xl font-black leading-tight tracking-tight">
              Register operators for the audit trail system.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-slate-300">
              New accounts are sent to the Spring Boot authentication service and stored by JPA in the configured PostgreSQL database.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-md border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase text-slate-400">Service</p>
              <p className="mt-2 font-black">Spring Boot</p>
            </div>
            <div className="rounded-md border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase text-slate-400">Table</p>
              <p className="mt-2 font-black">users</p>
            </div>
            <div className="rounded-md border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase text-slate-400">Audit</p>
              <p className="mt-2 font-black">activity_logs</p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <div className="mb-4 inline-flex rounded-lg bg-slate-950 p-3 text-white">
                <Shield className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-black tracking-tight text-slate-950">Create Account</h2>
              <p className="mt-2 text-sm text-slate-500">Choose a role and create secure audit dashboard credentials.</p>
            </div>

            {success && (
              <div className="mb-5 flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Registration successful. Redirecting to login...</span>
              </div>
            )}

            {error && (
              <div className="mb-5 flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm font-semibold text-rose-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-bold uppercase tracking-wide text-slate-600">Username</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-600 transition-colors">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    name="username"
                    required
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="unique username"
                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-950 placeholder-slate-400 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-bold uppercase tracking-wide text-slate-600">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-600 transition-colors">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-950 placeholder-slate-400 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-bold uppercase tracking-wide text-slate-600">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-600 transition-colors">
                    <KeyRound className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="minimum 6 characters"
                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-950 placeholder-slate-400 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-bold uppercase tracking-wide text-slate-600">System Role</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-600 transition-colors">
                    <ShieldAlert className="h-4 w-4" />
                  </div>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-950 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                  >
                    <option value="USER">USER - read only auditor</option>
                    <option value="ADMIN">ADMIN - full access</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || success}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-black text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Creating account...</span>
                  </>
                ) : (
                  <span>Create Credentials</span>
                )}
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-slate-500">
              Already registered?{' '}
              <Link to="/login" className="font-black text-teal-700 hover:text-teal-800">
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Register;
