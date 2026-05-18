import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { BookOpen, RefreshCw, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [skills, setSkills] = useState([]);
  
  useEffect(() => {
    // In a real app, we'd fetch dashboard summary stats here
    api.get('/skills/all').then(res => {
      setSkills(res.data.slice(0, 3)); // Just show recent 3 skills
    }).catch(console.error);
  }, []);

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-xl">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name || 'User'}!</h1>
        <p className="text-blue-100 text-lg max-w-2xl">Ready to learn something new today? Explore skills offered by your peers or offer your own expertise.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
            <BookOpen size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Available Skills</p>
            <p className="text-2xl font-bold text-slate-900">Explore</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600">
            <RefreshCw size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Pending Requests</p>
            <p className="text-2xl font-bold text-slate-900">Check</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="bg-amber-100 p-3 rounded-lg text-amber-600">
            <Star size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">My Rating</p>
            <p className="text-2xl font-bold text-slate-900">4.8 / 5</p>
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Recently Added Skills</h2>
          <Link to="/skills" className="text-blue-600 hover:text-blue-700 font-medium text-sm">View all &rarr;</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map(skill => (
            <div key={skill.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow group">
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{skill.skillName}</h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-2">{skill.description}</p>
              <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded-full">By {skill.userName}</span>
              </div>
            </div>
          ))}
          {skills.length === 0 && (
            <div className="col-span-3 text-center py-12 bg-white rounded-xl border border-slate-100">
              <p className="text-slate-500">No skills available right now.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
