import React from 'react';
import { User, Mail, Edit2 } from 'lucide-react';

const ProfileCard = ({ profile, isOwner, onEditClick }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
      <div className="px-6 pb-6 relative">
        <div className="flex justify-between items-end -mt-12 mb-4">
          <div className="w-24 h-24 rounded-full border-4 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
            <User size={48} className="text-slate-400" />
          </div>
          {isOwner && (
            <button 
              onClick={onEditClick}
              className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg transition-colors shadow-sm flex items-center"
            >
              <Edit2 size={16} className="mr-2" />
              Edit Profile
            </button>
          )}
        </div>
        
        <h1 className="text-2xl font-bold text-slate-900">{profile.name}</h1>
        
        <div className="mt-4 space-y-2">
          <div className="flex items-center text-slate-600 text-sm">
            <Mail size={16} className="mr-2 text-slate-400" />
            {profile.email}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100">
          <h3 className="text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider">About Me</h3>
          <p className="text-slate-600 leading-relaxed text-sm">
            {profile.bio || "This user hasn't written a bio yet."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
