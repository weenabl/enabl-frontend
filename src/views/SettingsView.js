import React from 'react';
import { Moon, Sun, Receipt, Calendar, MessageSquare, FolderOpen, AlertTriangle } from 'lucide-react';

export default function SettingsView({ darkMode, setDarkMode, setActiveTab }) {
  const corporateFeatures = [
    { id: 'invoices', icon: Receipt, label: 'Accounting & Invoicing', description: 'Manage invoices and payments' },
    { id: 'appointments', icon: Calendar, label: 'Appointments', description: 'Schedule and manage appointments' },
    { id: 'messages', icon: MessageSquare, label: 'Secure Messaging', description: 'Encrypted client communications' },
    { id: 'storage', icon: FolderOpen, label: 'Cloud Storage', description: 'Document management system' },
    { id: 'incidents', icon: AlertTriangle, label: 'Incidents & Reports', description: 'Report and track incidents' },
  ];

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Settings</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">Manage your preferences and access corporate features</p>
      </div>

      {/* Appearance */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 mb-4">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-4">Appearance</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">Theme</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Choose your preferred colour scheme</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
          </button>
        </div>
      </div>

      {/* Corporate Features */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 mb-4">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-1">Corporate</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">Access business management features</p>
        <div className="space-y-2">
          {corporateFeatures.map((feature) => (
            <button
              key={feature.id}
              onClick={() => setActiveTab(feature.id)}
              className="w-full flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors text-left"
            >
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <feature.icon size={18} className="text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{feature.label}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{feature.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Profile */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-4">Profile</h2>
        <div className="space-y-3">
          <button className="w-full text-left p-3 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors">
            <p className="text-sm font-medium text-slate-900 dark:text-white">Account Settings</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Manage your account details</p>
          </button>
          <button className="w-full text-left p-3 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors">
            <p className="text-sm font-medium text-slate-900 dark:text-white">Notifications</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Configure email and SMS alerts</p>
          </button>
          <button className="w-full text-left p-3 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors">
            <p className="text-sm font-medium text-slate-900 dark:text-white">Integrations</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Connect third-party services</p>
          </button>
        </div>
      </div>
    </div>
  );
}
