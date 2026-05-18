import React from 'react';
import { Star, User } from 'lucide-react';

const RatingCard = ({ rating }) => {
  const date = new Date(rating.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center mr-3">
            <User size={14} className="text-slate-500" />
          </div>
          <div>
            <div className="font-semibold text-sm text-slate-900">{rating.reviewerName}</div>
            <div className="text-xs text-slate-400">{date}</div>
          </div>
        </div>
        <div className="flex text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className={i < rating.rating ? 'fill-current' : 'text-slate-200'} />
          ))}
        </div>
      </div>
      <p className="text-sm text-slate-600 mt-2 italic">"{rating.feedback || "No feedback provided."}"</p>
    </div>
  );
};

export default RatingCard;
