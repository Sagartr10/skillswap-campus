import React from 'react';
import { FileQuestion } from 'lucide-react';

const EmptyState = ({ title, message }) => {
  return (
    <div className="col-span-full text-center py-12 bg-white rounded-xl border border-slate-100 flex flex-col items-center justify-center">
      <div className="bg-slate-50 p-4 rounded-full mb-4">
        <FileQuestion className="h-10 w-10 text-slate-400" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">{title}</h3>
      <p className="text-slate-500 max-w-sm">{message}</p>
    </div>
  );
};

export default EmptyState;
