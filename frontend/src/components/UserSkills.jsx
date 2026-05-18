import React from 'react';
import { BookOpen } from 'lucide-react';

const UserSkills = ({ skills }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center mb-4 pb-4 border-b border-slate-100">
        <BookOpen size={20} className="text-blue-600 mr-2" />
        <h2 className="text-lg font-bold text-slate-900">Offered Skills</h2>
      </div>
      
      {skills && skills.length > 0 ? (
        <div className="space-y-4">
          {skills.map(skill => (
            <div key={skill.id} className="p-4 rounded-lg bg-slate-50 border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-1">{skill.skillName}</h4>
              <p className="text-sm text-slate-600">{skill.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500 italic text-center py-4">No skills added yet.</p>
      )}
    </div>
  );
};

export default UserSkills;
