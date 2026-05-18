import api from './api';

const userService = {
  getUserProfile: async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },
  
  updateProfile: async (id, profileData) => {
    const response = await api.put(`/users/update/${id}`, profileData);
    return response.data;
  }
};

export default userService;
