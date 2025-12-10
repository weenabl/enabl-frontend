import React, { useState } from 'react';
import DashboardView from './views/DashboardView';
import ClientsView from './views/ClientsView';
import StaffView from './views/StaffView';
import InvoicesView from './views/InvoicesView';
import IncidentsView from './views/IncidentsView';
import AppointmentsView from './views/AppointmentsView';
import MessagesView from './views/MessagesView';
import StorageView from './views/StorageView';
import SettingsView from './views/SettingsView';
import Navigation from './components/Navigation';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [notification, setNotification] = useState(null);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className={`flex justify-center min-h-screen ${darkMode ? 'dark bg-slate-950' : 'bg-slate-100'} font-sans`}>
      <div className={`w-full max-w-md h-[100dvh] overflow-hidden flex flex-col relative bg-white dark:bg-slate-900 shadow-2xl transition-colors duration-300`}>
        
        {/* Top Notification Toast */}
        <div className={`absolute top-4 left-4 right-4 z-50 transform transition-all duration-300 ${notification ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
          <div className="bg-slate-800 text-white px-4 py-2 rounded-lg shadow-lg flex items-center justify-center gap-2 text-sm font-medium">
            {notification}
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-hidden p-6 pb-24 relative">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'clients' && <ClientsView showNotification={showNotification} />}
          {activeTab === 'staff' && <StaffView showNotification={showNotification} />}
          {activeTab === 'settings' && <SettingsView darkMode={darkMode} setDarkMode={setDarkMode} setActiveTab={setActiveTab} />}
          {activeTab === 'invoices' && <InvoicesView showNotification={showNotification} />}
          {activeTab === 'incidents' && <IncidentsView showNotification={showNotification} />}
          {activeTab === 'appointments' && <AppointmentsView showNotification={showNotification} />}
          {activeTab === 'messages' && <MessagesView showNotification={showNotification} />}
          {activeTab === 'storage' && <StorageView showNotification={showNotification} />}
        </div>

        {/* Bottom Navigation */}
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}
