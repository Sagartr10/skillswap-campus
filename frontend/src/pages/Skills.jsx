import React, { useState, useEffect, useContext } from 'react';
import skillService from '../services/skillService';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import SkillCard from '../components/SkillCard';
import SkillForm from '../components/SkillForm';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);

  const { user } = useContext(AuthContext);
  // Assuming user object has id. If not, fallback to 1 for demonstration.
  const currentUserId = user?.id || 1; 

  const fetchSkills = async () => {
    setLoading(true);
    try {
      let data;
      if (searchQuery.trim()) {
        data = await skillService.searchSkills(searchQuery);
      } else if (filter === 'my') {
        data = await skillService.getUserSkills(currentUserId);
      } else {
        data = await skillService.getAllSkills();
      }
      setSkills(data);
    } catch (err) {
      toast.error('Failed to load skills');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSkills();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, filter]);

  const handleAddOrUpdate = async (skillData, id) => {
    try {
      if (id) {
        await skillService.updateSkill(id, skillData);
        toast.success('Skill updated successfully!');
      } else {
        await skillService.addSkill(currentUserId, skillData);
        toast.success('Skill added successfully!');
      }
      setIsFormOpen(false);
      fetchSkills();
    } catch (err) {
      const errorData = err.response?.data;
      const errorMsg = typeof errorData === 'string' ? errorData : errorData?.skillName || errorData?.message || 'An error occurred';
      toast.error(errorMsg);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      try {
        await skillService.deleteSkill(id);
        toast.success('Skill deleted successfully!');
        fetchSkills();
      } catch (err) {
        toast.error('Failed to delete skill');
      }
    }
  };

  const handleRequestExchange = async (skill) => {
    try {
      await api.post('/requests/send', {
        receiverId: skill.userId,
        skillId: skill.id
      });
      toast.success(`Exchange request sent for ${skill.skillName}!`);
    } catch (err) {
      const errorData = err.response?.data;
      const errorMsg = typeof errorData === 'string' ? errorData : errorData?.message || 'Failed to send request';
      toast.error(errorMsg);
    }
  };

  const openAddModal = () => {
    setEditingSkill(null);
    setIsFormOpen(true);
  };

  const openEditModal = (skill) => {
    setEditingSkill(skill);
    setIsFormOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Explore Skills</h1>
          <p className="text-slate-500 text-sm mt-1">Find what you want to learn or offer your own skills.</p>
        </div>
        
        <button 
          onClick={openAddModal}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm whitespace-nowrap"
        >
          <Plus size={18} />
          <span>Add Skill</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <SearchBar 
          value={searchQuery} 
          onChange={setSearchQuery} 
          placeholder="Search for Python, Guitar, etc..." 
        />
        
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${filter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            All Skills
          </button>
          <button
            onClick={() => setFilter('my')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${filter === 'my' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            My Skills
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-20"><Loader /></div>
      ) : skills.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <SkillCard 
              key={skill.id} 
              skill={skill} 
              currentUserId={currentUserId}
              onEdit={openEditModal}
              onDelete={handleDelete}
              onRequest={handleRequestExchange}
            />
          ))}
        </div>
      ) : (
        <EmptyState 
          title={searchQuery ? 'No skills found matching your search.' : filter === 'my' ? "You haven't added any skills yet." : 'No skills available yet.'}
          message={searchQuery ? "Try a different keyword." : filter === 'my' ? "Click 'Add Skill' to offer something to the community." : "Check back later or be the first to add a skill!"}
        />
      )}

      <SkillForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onSubmit={handleAddOrUpdate}
        initialData={editingSkill}
      />
    </div>
  );
};

export default Skills;
