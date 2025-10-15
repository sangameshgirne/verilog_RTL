import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import Navbar from '../Navbar/Navbar';
import './Profile.css';

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return null;
  }

  return (
    <>
      <Navbar />
      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.photos && user.photos[0] ? (
                <img src={user.photos[0]} alt={user.name} />
              ) : (
                <div className="avatar-placeholder">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <h1>{user.name}</h1>
            <p className="profile-age">{user.age} years old</p>
          </div>

          <div className="profile-info">
            <div className="info-item">
              <label>Email</label>
              <p>{user.email}</p>
            </div>

            <div className="info-item">
              <label>Gender</label>
              <p>{user.gender}</p>
            </div>

            {user.bio && (
              <div className="info-item">
                <label>Bio</label>
                <p>{user.bio}</p>
              </div>
            )}

            {user.interests && user.interests.length > 0 && (
              <div className="info-item">
                <label>Interests</label>
                <div className="interests-list">
                  {user.interests.map((interest, index) => (
                    <span key={index} className="interest-badge">{interest}</span>
                  ))}
                </div>
              </div>
            )}

            {user.preferences && (
              <div className="info-item">
                <label>Preferences</label>
                <div className="preferences-info">
                  <p>Age Range: {user.preferences.ageRange?.min} - {user.preferences.ageRange?.max}</p>
                  <p>Distance: {user.preferences.distance} km</p>
                  <p>Looking for: {user.preferences.genderPreference}</p>
                </div>
              </div>
            )}
          </div>

          <div className="profile-actions">
            <Link to="/edit-profile" className="btn btn-primary">
              Edit Profile
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
