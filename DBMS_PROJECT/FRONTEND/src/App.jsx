import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Logs from './pages/Logs';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Main Layout Wrapper
const AppLayout = () => {
  const { role } = useSelector((state) => state.auth);
  
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-950">
      <Navbar />
      <div className="flex flex-1 overflow-hidden min-h-[calc(100vh-4rem)]">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-slate-100">
          <Routes>
            <Route path="/" element={role === 'ADMIN' ? <Dashboard /> : <Navigate to="/logs" replace />} />
            <Route path="/logs" element={<Logs />} />
            <Route path="*" element={<Navigate to={role === 'ADMIN' ? "/" : "/logs"} replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Private App Routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
