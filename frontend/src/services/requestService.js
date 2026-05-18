import api from './api';

const requestService = {
  sendRequest: async (receiverId, skillId) => {
    const response = await api.post('/requests/send', { receiverId, skillId });
    return response.data;
  },
  
  acceptRequest: async (id) => {
    const response = await api.put(`/requests/${id}/status`, null, { params: { status: 'ACCEPTED' } });
    return response.data;
  },
  
  rejectRequest: async (id) => {
    const response = await api.put(`/requests/${id}/status`, null, { params: { status: 'REJECTED' } });
    return response.data;
  },

  cancelRequest: async (id) => {
    const response = await api.put(`/requests/${id}/status`, null, { params: { status: 'CANCELLED' } });
    return response.data;
  },
  
  getSentRequests: async () => {
    const response = await api.get('/requests/sent');
    return response.data;
  },
  
  getReceivedRequests: async () => {
    const response = await api.get('/requests/received');
    return response.data;
  }
};

export default requestService;
