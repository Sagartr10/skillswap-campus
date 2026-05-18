import React from 'react';
import { Star, Repeat, BookOpen } from 'lucide-react';

const UserStats = ({ averageRating, totalExchanges, totalSkills }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 flex flex-col items-center justify-center text-center">
        <div className="w-10 h-10 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mb-2">
          <Star size={20} className="fill-current" />
        </div>
        <div className="text-2xl font-bold text-slate-900">{averageRating > 0 ? averageRating.toFixed(1) : 'New'}</div>
        <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Rating</div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 flex flex-col items-center justify-center text-center">
        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-2">
          <Repeat size={20} />
        </div>
        <div className="text-2xl font-bold text-slate-900">{totalExchanges || 0}</div>
        <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Exchanges</div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 flex flex-col items-center justify-center text-center">
        <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-2">
          <BookOpen size={20} />
        </div>
        <div className="text-2xl font-bold text-slate-900">{totalSkills || 0}</div>
        <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Skills</div>
      </div>
    </div>
  );
};

export default UserStats;
