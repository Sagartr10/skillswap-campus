import React, { useState, useEffect } from 'react';
import requestService from '../services/requestService';
import RequestTabs from '../components/RequestTabs';
import RequestCard from '../components/RequestCard';
import EmptyRequests from '../components/EmptyRequests';
import Loader from '../components/Loader';
import toast from 'react-hot-toast';

const Requests = () => {
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('received');

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const [received, sent] = await Promise.all([
        requestService.getReceivedRequests(),
        requestService.getSentRequests()
      ]);
      setReceivedRequests(received);
      setSentRequests(sent);
    } catch (err) {
      toast.error('Failed to load exchange requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAction = async (requestId, actionType) => {
    try {
      if (actionType === 'accept') {
        await requestService.acceptRequest(requestId);
        toast.success('Request accepted!');
      } else if (actionType === 'reject') {
        await requestService.rejectRequest(requestId);
        toast.success('Request rejected.');
      } else if (actionType === 'cancel') {
        await requestService.cancelRequest(requestId);
        toast.success('Request cancelled.');
      }
      
      // Refresh list to get updated status
      fetchRequests();
    } catch (err) {
      const errorData = err.response?.data;
      const errorMsg = typeof errorData === 'string' ? errorData : errorData?.message || `Failed to ${actionType} request`;
      toast.error(errorMsg);
    }
  };

  const currentRequests = activeTab === 'received' ? receivedRequests : sentRequests;
  const pendingReceivedCount = receivedRequests.filter(r => r.status === 'PENDING').length;
  const pendingSentCount = sentRequests.filter(r => r.status === 'PENDING').length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Exchange Requests</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your incoming and outgoing skill swap requests.</p>
      </div>

      <RequestTabs 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        receivedCount={pendingReceivedCount}
        sentCount={pendingSentCount}
      />

      {loading ? (
        <div className="py-20"><Loader /></div>
      ) : currentRequests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentRequests.map((request) => (
            <RequestCard 
              key={request.id} 
              request={request} 
              type={activeTab} 
              onAction={handleAction} 
            />
          ))}
        </div>
      ) : (
        <EmptyRequests isReceived={activeTab === 'received'} />
      )}
    </div>
  );
};

export default Requests;
