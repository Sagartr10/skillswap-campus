import React from 'react';
import { Inbox, Send } from 'lucide-react';

const RequestTabs = ({ activeTab, onTabChange, receivedCount, sentCount }) => {
  return (
    <div className="flex bg-slate-100 p-1 rounded-lg inline-flex mb-6">
      <button
        onClick={() => onTabChange('received')}
        className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
          activeTab === 'received' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        <Inbox size={16} className="mr-2" />
        Received Requests
        {receivedCount > 0 && (
          <span className="ml-2 bg-blue-100 text-blue-600 py-0.5 px-2 rounded-full text-xs">
            {receivedCount}
          </span>
        )}
      </button>
      <button
        onClick={() => onTabChange('sent')}
        className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
          activeTab === 'sent' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        <Send size={16} className="mr-2" />
        Sent Requests
        {sentCount > 0 && (
          <span className="ml-2 bg-slate-200 text-slate-600 py-0.5 px-2 rounded-full text-xs">
            {sentCount}
          </span>
        )}
      </button>
    </div>
  );
};

export default RequestTabs;
