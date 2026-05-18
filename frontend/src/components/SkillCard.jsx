import React from 'react';
import { BookOpen, User, Edit, Trash2, Send } from 'lucide-react';

const SkillCard = ({ skill, currentUserId, onEdit, onDelete, onRequest }) => {
  const isOwner = skill.userId === currentUserId;

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 overflow-hidden flex flex-col h-full group">
      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center space-x-2 text-blue-600 mb-2">
            <BookOpen size={20} />
            <h3 className="text-xl font-bold text-slate-900 line-clamp-1">{skill.skillName}</h3>
          </div>
          
          {isOwner && (
            <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => onEdit(skill)}
                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                title="Edit Skill"
              >
                <Edit size={16} />
              </button>
              <button 
                onClick={() => onDelete(skill.id)}
                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                title="Delete Skill"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>
        
        <p className="text-slate-600 text-sm mb-4 line-clamp-3">
          {skill.description}
        </p>
        
        <div className="flex items-center text-sm text-slate-500 font-medium">
          <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center mr-2">
            <User size={14} className="text-slate-500" />
          </div>
          {isOwner ? 'You' : skill.userName || 'Unknown User'}
        </div>
      </div>
      
      {!isOwner && (
        <div className="px-5 py-4 border-t border-slate-50 bg-slate-50/50">
          <button 
            onClick={() => onRequest(skill)}
            className="w-full flex items-center justify-center space-x-2 text-blue-600 bg-blue-50 hover:bg-blue-100 font-medium py-2 rounded-lg transition-colors"
          >
            <Send size={16} />
            <span>Request Exchange</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default SkillCard;
