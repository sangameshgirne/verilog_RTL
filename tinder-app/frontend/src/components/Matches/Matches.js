import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import Navbar from '../Navbar/Navbar';
import { connectionAPI } from '../../utils/api';
import './Matches.css';

const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await connectionAPI.getMatches();
      setMatches(response.data);
    } catch (error) {
      toast.error('Failed to load matches');
    } finally {
      setLoading(false);
    }
  };

  const handleUnmatch = async (userId, userName) => {
    if (window.confirm(`Are you sure you want to unmatch with ${userName}?`)) {
      try {
        await connectionAPI.unmatch(userId);
        setMatches(matches.filter(match => match.user._id !== userId));
        toast.success('Unmatched successfully');
      } catch (error) {
        toast.error('Failed to unmatch');
      }
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="matches-container">
        <h1 className="page-title">Your Matches</h1>

        {matches.length === 0 ? (
          <div className="no-matches">
            <div className="empty-state">
              <span className="empty-icon">💔</span>
              <h2>No matches yet</h2>
              <p>Start swiping to find your perfect match!</p>
            </div>
          </div>
        ) : (
          <div className="matches-grid">
            {matches.map((match) => (
              <div key={match._id} className="match-card">
                <div 
                  className="match-photo"
                  style={{
                    backgroundImage: match.user.photos && match.user.photos[0]
                      ? `url(${match.user.photos[0]})`
                      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  }}
                >
                  {(!match.user.photos || !match.user.photos[0]) && (
                    <div className="match-avatar">
                      {match.user.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="match-info">
                  <h3>{match.user.name}, {match.user.age}</h3>
                  {match.user.bio && <p className="match-bio">{match.user.bio}</p>}
                  
                  {match.user.interests && match.user.interests.length > 0 && (
                    <div className="match-interests">
                      {match.user.interests.slice(0, 3).map((interest, i) => (
                        <span key={i} className="interest-tag">{interest}</span>
                      ))}
                    </div>
                  )}

                  <div className="match-date">
                    Matched on {new Date(match.matchedAt).toLocaleDateString()}
                  </div>

                  <button
                    className="btn btn-danger btn-unmatch"
                    onClick={() => handleUnmatch(match.user._id, match.user.name)}
                  >
                    Unmatch
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Matches;
