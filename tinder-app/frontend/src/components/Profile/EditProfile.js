import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import AuthContext from '../../context/AuthContext';
import { profileAPI } from '../../utils/api';
import Navbar from '../Navbar/Navbar';
import './Profile.css';

const EditProfile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    age: user?.age || '',
    bio: user?.bio || '',
    interests: user?.interests?.join(', ') || '',
    ageMin: user?.preferences?.ageRange?.min || 18,
    ageMax: user?.preferences?.ageRange?.max || 80,
    distance: user?.preferences?.distance || 50,
    genderPreference: user?.preferences?.genderPreference || 'all'
  });
  const [loading, setLoading] = useState(false);

  const { name, age, bio, interests, ageMin, ageMax, distance, genderPreference } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const interestsArray = interests.split(',').map(i => i.trim()).filter(i => i);
      
      const response = await profileAPI.updateProfile({
        name,
        age: parseInt(age),
        bio,
        interests: interestsArray,
        preferences: {
          ageRange: {
            min: parseInt(ageMin),
            max: parseInt(ageMax)
          },
          distance: parseInt(distance),
          genderPreference
        }
      });

      updateUser(response.data);
      toast.success('Profile updated successfully!');
      navigate('/profile');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="profile-container">
        <div className="profile-card">
          <h1 className="profile-title">Edit Profile</h1>

          <form onSubmit={onSubmit} className="edit-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={name}
                onChange={onChange}
                className="form-control"
                required
              />
            </div>

            <div className="form-group">
              <label>Age</label>
              <input
                type="number"
                name="age"
                value={age}
                onChange={onChange}
                className="form-control"
                required
                min="18"
              />
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                name="bio"
                value={bio}
                onChange={onChange}
                className="form-control"
                rows="4"
                placeholder="Tell others about yourself..."
              />
            </div>

            <div className="form-group">
              <label>Interests (comma separated)</label>
              <input
                type="text"
                name="interests"
                value={interests}
                onChange={onChange}
                className="form-control"
                placeholder="e.g., Music, Travel, Sports"
              />
            </div>

            <h3 className="section-title">Preferences</h3>

            <div className="form-row">
              <div className="form-group">
                <label>Min Age</label>
                <input
                  type="number"
                  name="ageMin"
                  value={ageMin}
                  onChange={onChange}
                  className="form-control"
                  min="18"
                />
              </div>

              <div className="form-group">
                <label>Max Age</label>
                <input
                  type="number"
                  name="ageMax"
                  value={ageMax}
                  onChange={onChange}
                  className="form-control"
                  min="18"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Distance (km)</label>
              <input
                type="number"
                name="distance"
                value={distance}
                onChange={onChange}
                className="form-control"
                min="1"
              />
            </div>

            <div className="form-group">
              <label>Looking For</label>
              <select
                name="genderPreference"
                value={genderPreference}
                onChange={onChange}
                className="form-control"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="all">All</option>
              </select>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => navigate('/profile')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditProfile;
