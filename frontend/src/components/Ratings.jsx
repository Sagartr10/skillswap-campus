import React from 'react';
import { MessageSquare } from 'lucide-react';
import RatingCard from './RatingCard';

const Ratings = ({ ratings }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center mb-4 pb-4 border-b border-slate-100">
        <MessageSquare size={20} className="text-blue-600 mr-2" />
        <h2 className="text-lg font-bold text-slate-900">Feedback & Ratings</h2>
      </div>
      
      {ratings && ratings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ratings.map(rating => (
            <RatingCard key={rating.id} rating={rating} />
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-sm text-slate-500 italic">No ratings received yet.</p>
        </div>
      )}
    </div>
  );
};

export default Ratings;
