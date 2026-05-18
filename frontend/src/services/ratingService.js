import api from './api';

const ratingService = {
  addRating: async (ratingData) => {
    const response = await api.post('/ratings/add', ratingData);
    return response.data;
  },
  
  getUserRatings: async (id) => {
    const response = await api.get(`/ratings/user/${id}`);
    return response.data;
  },
  
  getAverageRating: async (id) => {
    const response = await api.get(`/ratings/average/${id}`);
    return response.data;
  }
};

export default ratingService;
