const fs = require('fs');
const path = require('path');

// Base directory for the React frontend
const FRONTEND_SRC = path.join(__dirname, 'FRONTEND', 'src');

const filesToGenerate = [
  {
    path: 'components/Sidebar.jsx',
    content: `import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ user }) => {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          {/* Administratively gated route */}
          {user?.role === 'ADMIN' && (
            <li>
              <Link to="/dashboard">📊 Overview</Link>
            </li>
          )}
          
          {/* Standard route available to all authenticated profiles */}
          <li>
            <Link to="/logs">📋 Audit Trail</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
`
  },
  {
    path: 'components/AuditTrailLedger.jsx',
    content: `import React from 'react';

const AuditTrailLedger = ({ logs, user, handleDelete }) => {
  const isAdmin = user?.role === 'ADMIN';

  return (
    <div className="audit-trail-ledger">
      <h2>Audit Trail Ledger</h2>
      
      {!logs || logs.length === 0 ? (
        <p>No activity logs found in the current scope.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Action Event</th>
              <th>Username</th>
              {/* Drop column header if not ADMIN */}
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log._id}>
                <td>{new Date(log.createdAt).toLocaleString()}</td>
                <td>{log.action}</td>
                <td>{log.username}</td>
                {/* Drop data cell and eviction trigger if not ADMIN */}
                {isAdmin && (
                  <td>
                    <button 
                      onClick={() => handleDelete(log._id)}
                      title="Evict Log"
                    >
                      🗑️
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AuditTrailLedger;
`
  },
  {
    path: 'pages/OverviewDashboard.jsx',
    content: `import React from 'react';
import { Navigate } from 'react-router-dom';

const OverviewDashboard = ({ user }) => {
  // Immediate redirection mechanism for non-ADMIN states
  if (user?.role !== 'ADMIN') {
    return <Navigate to="/logs" replace />;
  }

  return (
    <main className="dashboard-container">
      <h1>📊 System Overview</h1>
      <section className="admin-widgets">
        <p>Welcome back. You are viewing global system metrics.</p>
        {/* Administrative charts, metadata, and controls render here */}
      </section>
    </main>
  );
};

export default OverviewDashboard;
`
  }
];

function applyRBAC() {
  console.log('🚀 Starting RBAC file generation script...');

  filesToGenerate.forEach((fileObj) => {
    const fullPath = path.join(FRONTEND_SRC, fileObj.path);
    const dir = path.dirname(fullPath);

    // Ensure the directory exists
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      console.log("📁 Created directory: " + dir);
    }

    // Write the new file contents securely
    try {
      fs.writeFileSync(fullPath, fileObj.content, 'utf8');
      console.log("✅ Successfully updated: " + fileObj.path);
    } catch (err) {
      console.error("❌ Failed to update " + fileObj.path + ": ", err.message);
    }
  });

  console.log('🎉 RBAC injection completed successfully.');
}

// Execute the script
applyRBAC();
