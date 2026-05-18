import api from './api';

const skillService = {
  addSkill: async (userId, skillData) => {
    const payload = { ...skillData, userId };
    const response = await api.post('/skills/add', payload);
    return response.data;
  },
  
  updateSkill: async (id, skillData) => {
    const response = await api.put(`/skills/update/${id}`, skillData);
    return response.data;
  },
  
  deleteSkill: async (id) => {
    const response = await api.delete(`/skills/${id}`);
    return response.data;
  },
  
  getAllSkills: async () => {
    const response = await api.get('/skills/all');
    return response.data;
  },
  
  searchSkills: async (keyword) => {
    const response = await api.get(`/skills/search?keyword=${keyword}`);
    return response.data;
  },
  
  getUserSkills: async (id) => {
    const response = await api.get(`/skills/user/${id}`);
    return response.data;
  }
};

export default skillService;
