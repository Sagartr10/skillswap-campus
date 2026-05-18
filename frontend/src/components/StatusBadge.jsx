import React from 'react';
import { CheckCircle, XCircle, Clock, XOctagon } from 'lucide-react';

const StatusBadge = ({ status }) => {
  const statusConfig = {
    PENDING: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock, label: 'Pending' },
    ACCEPTED: { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle, label: 'Accepted' },
    REJECTED: { color: 'bg-red-100 text-red-800 border-red-200', icon: XCircle, label: 'Rejected' },
    CANCELLED: { color: 'bg-slate-100 text-slate-800 border-slate-200', icon: XOctagon, label: 'Cancelled' }
  };

  const config = statusConfig[status] || statusConfig.PENDING;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${config.color}`}>
      <Icon size={12} className="mr-1.5" />
      {config.label}
    </span>
  );
};

export default StatusBadge;
