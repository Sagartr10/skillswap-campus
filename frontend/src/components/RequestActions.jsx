import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

const RequestActions = ({ request, type, onAction }) => {
  const [loading, setLoading] = useState(false);

  const handleAction = async (actionType) => {
    let confirmMsg = '';
    if (actionType === 'accept') confirmMsg = 'Are you sure you want to accept this request?';
    if (actionType === 'reject') confirmMsg = 'Are you sure you want to reject this request?';
    if (actionType === 'cancel') confirmMsg = 'Are you sure you want to cancel your request?';

    if (window.confirm(confirmMsg)) {
      setLoading(true);
      await onAction(request.id, actionType);
      setLoading(false);
    }
  };

  if (request.status !== 'PENDING') return null;

  if (type === 'received') {
    return (
      <div className="flex space-x-2 mt-4 pt-4 border-t border-slate-100">
        <button
          onClick={() => handleAction('accept')}
          disabled={loading}
          className="flex-1 flex items-center justify-center px-3 py-2 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
        >
          <Check size={16} className="mr-1.5" />
          Accept
        </button>
        <button
          onClick={() => handleAction('reject')}
          disabled={loading}
          className="flex-1 flex items-center justify-center px-3 py-2 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
        >
          <X size={16} className="mr-1.5" />
          Reject
        </button>
      </div>
    );
  }

  if (type === 'sent') {
    return (
      <div className="mt-4 pt-4 border-t border-slate-100">
        <button
          onClick={() => handleAction('cancel')}
          disabled={loading}
          className="w-full flex items-center justify-center px-3 py-2 bg-slate-50 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
        >
          <X size={16} className="mr-1.5" />
          Cancel Request
        </button>
      </div>
    );
  }

  return null;
};

export default RequestActions;
