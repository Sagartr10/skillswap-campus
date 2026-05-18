import React from 'react';
import { Inbox } from 'lucide-react';

const EmptyRequests = ({ isReceived }) => {
  return (
    <div className="col-span-full text-center py-16 bg-white rounded-xl border border-slate-100 flex flex-col items-center justify-center">
      <div className="bg-slate-50 p-4 rounded-full mb-4">
        <Inbox className="h-10 w-10 text-slate-400" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">
        No {isReceived ? 'received' : 'sent'} requests yet
      </h3>
      <p className="text-slate-500 max-w-sm">
        {isReceived 
          ? "When someone wants to learn your skills, their requests will appear here." 
          : "You haven't requested to learn any skills yet. Explore the skills page to find something new!"}
      </p>
    </div>
  );
};

export default EmptyRequests;
