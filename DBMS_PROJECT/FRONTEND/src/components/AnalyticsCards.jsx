import React from 'react';
import { Shield, ShieldAlert, Users, ShieldX } from 'lucide-react';

const AnalyticsCards = ({ totalLogs, failedLogins, activeUsers, errorCount }) => {
  const cards = [
    {
      title: 'Total Logs',
      value: totalLogs,
      icon: Shield,
      textColor: 'text-teal-700',
      bgColor: 'bg-teal-50',
      borderColor: 'border-slate-200',
    },
    {
      title: 'Failed Logins',
      value: failedLogins,
      icon: ShieldAlert,
      color: 'amber',
      textColor: 'text-amber-700',
      bgColor: 'bg-amber-50',
      borderColor: 'border-slate-200',
    },
    {
      title: 'Active Users',
      value: activeUsers,
      icon: Users,
      color: 'emerald',
      textColor: 'text-emerald-700',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-slate-200',
    },
    {
      title: 'Total Failures / Errors',
      value: errorCount,
      icon: ShieldX,
      color: 'rose',
      textColor: 'text-rose-700',
      bgColor: 'bg-rose-50',
      borderColor: 'border-slate-200',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className={`rounded-lg border ${card.borderColor} bg-white p-5 shadow-sm transition hover:border-slate-300 select-none`}
          >
            <div className="flex items-center justify-between">
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide leading-none">
                  {card.title}
                </span>
                <span className="text-2xl font-black text-slate-950 tracking-tight mt-3">
                  {(card.value || 0).toLocaleString()}
                </span>
              </div>
              <div className={`p-3 rounded-lg ${card.bgColor} ${card.textColor}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AnalyticsCards;
