import React from 'react';
import { Users, UserCog, Receipt, AlertTriangle, Calendar, MessageSquare, TrendingUp, Clock } from 'lucide-react';

export default function DashboardView() {
  const stats = [
    { label: 'Active Clients', value: '24', icon: Users, color: 'text-blue-600 dark:text-blue-400' },
    { label: 'Staff Members', value: '8', icon: UserCog, color: 'text-green-600 dark:text-green-400' },
    { label: 'Pending Invoices', value: '5', icon: Receipt, color: 'text-yellow-600 dark:text-yellow-400' },
    { label: 'Open Incidents', value: '2', icon: AlertTriangle, color: 'text-red-600 dark:text-red-400' }
  ];

  const upcomingAppointments = [
    { id: 1, client: 'John Doe', time: '10:00 AM', service: 'Occupational Therapy' },
    { id: 2, client: 'Jane Smith', time: '2:30 PM', service: 'Physiotherapy' },
    { id: 3, client: 'Robert Williams', time: '4:00 PM', service: 'Assessment' }
  ];

  const recentActivity = [
    { id: 1, text: 'New client record added: Sarah Johnson', time: '2 hours ago' },
    { id: 2, text: 'Invoice INV-2024-045 marked as paid', time: '3 hours ago' },
    { id: 3, text: 'Incident report reviewed and closed', time: '5 hours ago' },
    { id: 4, text: 'Appointment scheduled for next week', time: '1 day ago' }
  ];

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Dashboard</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">Welcome back! Here's your overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <stat.icon size={20} className={stat.color} />
              <TrendingUp size={14} className="text-slate-400" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Upcoming Appointments */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar size={18} />
            Today's Appointments
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">{upcomingAppointments.length} scheduled</span>
        </div>
        <div className="space-y-2">
          {upcomingAppointments.map((apt) => (
            <div key={apt.id} className="flex items-center gap-2 p-2.5 bg-slate-50 dark:bg-slate-700 rounded-lg">
              <div className="flex-shrink-0 w-12 text-center">
                <p className="text-xs font-bold text-blue-600 dark:text-blue-400">{apt.time.split(' ')[0]}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">{apt.time.split(' ')[1]}</p>
              </div>
              <div className="flex-1 min-w-0 border-l border-slate-200 dark:border-slate-600 pl-2">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{apt.client}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">{apt.service}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <MessageSquare size={18} />
            Recent Activity
          </h2>
        </div>
        <div className="space-y-2.5">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex gap-2.5">
              <div className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-900 dark:text-white leading-snug">{activity.text}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button className="p-3 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors text-left">
            <Users size={18} className="mb-2 text-slate-600 dark:text-slate-400" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">Add Client</p>
          </button>
          <button className="p-3 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors text-left">
            <Calendar size={18} className="mb-2 text-slate-600 dark:text-slate-400" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">Schedule</p>
          </button>
          <button className="p-3 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors text-left">
            <Receipt size={18} className="mb-2 text-slate-600 dark:text-slate-400" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">Create Invoice</p>
          </button>
          <button className="p-3 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors text-left">
            <AlertTriangle size={18} className="mb-2 text-slate-600 dark:text-slate-400" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">Report Incident</p>
          </button>
        </div>
      </div>
    </div>
  );
}
