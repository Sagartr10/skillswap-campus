import React from 'react';
import { BookOpen, User, Calendar } from 'lucide-react';
import StatusBadge from './StatusBadge';
import RequestActions from './RequestActions';

const RequestCard = ({ request, type, onAction }) => {
  const date = new Date(request.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  const otherPersonName = type === 'received' ? request.senderName : request.receiverName;
  const contextText = type === 'received' ? 'wants to learn' : 'you want to learn';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <StatusBadge status={request.status} />
        <div className="flex items-center text-slate-400 text-xs font-medium">
          <Calendar size={12} className="mr-1" />
          {date}
        </div>
      </div>
      
      <div className="flex-grow">
        <div className="flex items-center text-blue-600 mb-2">
          <BookOpen size={18} className="mr-2" />
          <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{request.skillName}</h3>
        </div>
        
        <div className="flex items-center mt-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center mr-3 flex-shrink-0">
            <User size={16} className="text-slate-500" />
          </div>
          <div className="line-clamp-1">
            <span className="font-semibold text-slate-900">{otherPersonName}</span>
            <span className="text-slate-500 ml-1">{contextText}</span>
          </div>
        </div>
      </div>

      <RequestActions request={request} type={type} onAction={onAction} />
    </div>
  );
};

export default RequestCard;
