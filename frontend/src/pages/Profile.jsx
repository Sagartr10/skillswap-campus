import React, { useState, useEffect, useContext } from 'react';
import userService from '../services/userService';
import skillService from '../services/skillService';
import ratingService from '../services/ratingService';
import requestService from '../services/requestService';
import { AuthContext } from '../context/AuthContext';
import ProfileCard from '../components/ProfileCard';
import EditProfileModal from '../components/EditProfileModal';
import UserStats from '../components/UserStats';
import UserSkills from '../components/UserSkills';
import Ratings from '../components/Ratings';
import Loader from '../components/Loader';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const userId = user?.id;

  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalExchanges, setTotalExchanges] = useState(0);
  
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const fetchProfileData = async () => {
    if (!userId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [profileData, skillsData, ratingsData, avgRating, requestsData] = await Promise.all([
        userService.getUserProfile(userId),
        skillService.getUserSkills(userId),
        ratingService.getUserRatings(userId),
        ratingService.getAverageRating(userId),
        requestService.getReceivedRequests()
      ]);
      
      setProfile(profileData);
      setSkills(skillsData);
      setRatings(ratingsData);
      setAverageRating(avgRating);
      
      const accepted = requestsData.filter(r => r.status === 'ACCEPTED').length;
      setTotalExchanges(accepted);

    } catch (err) {
      toast.error('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileData();
  }, [userId]);

  const handleUpdateProfile = async (updatedData) => {
    try {
      const payload = { ...profile, ...updatedData };
      await userService.updateProfile(userId, payload);
      toast.success('Profile updated successfully!');
      setIsEditModalOpen(false);
      fetchProfileData();
    } catch (err) {
      toast.error('Failed to update profile');
    }
  };

  if (loading) return <div className="py-20"><Loader /></div>;
  if (!profile) return <div className="text-center py-20 text-slate-500">Profile not found.</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Profile Info & Stats */}
        <div className="lg:col-span-1 space-y-6">
          <ProfileCard 
            profile={profile} 
            isOwner={true} 
            onEditClick={() => setIsEditModalOpen(true)} 
          />
          <UserStats 
            averageRating={averageRating} 
            totalExchanges={totalExchanges} 
            totalSkills={skills.length} 
          />
        </div>
        
        {/* Right Column - Skills & Ratings */}
        <div className="lg:col-span-2 space-y-6">
          <UserSkills skills={skills} />
          <Ratings ratings={ratings} />
        </div>
        
      </div>

      <EditProfileModal 
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleUpdateProfile}
        profile={profile}
      />
    </div>
  );
};

export default Profile;
