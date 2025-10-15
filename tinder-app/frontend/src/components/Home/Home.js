import React, { useState, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import TinderCard from 'react-tinder-card';
import Navbar from '../Navbar/Navbar';
import { connectionAPI } from '../../utils/api';
import './Home.css';

const Home = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentIndexRef = useRef(currentIndex);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await connectionAPI.getDiscoverUsers();
      setUsers(response.data);
      setCurrentIndex(response.data.length - 1);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const updateCurrentIndex = (val) => {
    setCurrentIndex(val);
    currentIndexRef.current = val;
  };

  const canSwipe = currentIndex >= 0;

  const swiped = async (direction, userId) => {
    updateCurrentIndex(currentIndex - 1);

    try {
      if (direction === 'right') {
        const response = await connectionAPI.likeUser(userId);
        if (response.data.isMatch) {
          toast.success(`🎉 It's a Match with ${response.data.user.name}!`);
        }
      } else if (direction === 'left') {
        await connectionAPI.dislikeUser(userId);
      }
    } catch (error) {
      toast.error('Action failed');
    }
  };

  const swipe = async (direction) => {
    if (canSwipe && currentIndex < users.length) {
      const user = users[currentIndex];
      await swiped(direction, user._id);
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
      <div className="home-container">
        <div className="cards-container">
          {users.length === 0 ? (
            <div className="no-users">
              <h2>No more users to discover</h2>
              <p>Check back later for more matches!</p>
              <button onClick={fetchUsers} className="btn btn-primary">
                Refresh
              </button>
            </div>
          ) : (
            <>
              <div className="card-stack">
                {users.map((user, index) => (
                  <TinderCard
                    key={user._id}
                    onSwipe={(dir) => swiped(dir, user._id)}
                    preventSwipe={['up', 'down']}
                    className="swipe-card"
                  >
                    <div 
                      className="user-card"
                      style={{
                        backgroundImage: user.photos && user.photos[0] 
                          ? `url(${user.photos[0]})` 
                          : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                      }}
                    >
                      <div className="user-card-content">
                        <h2>{user.name}, {user.age}</h2>
                        {user.bio && <p className="user-bio">{user.bio}</p>}
                        {user.interests && user.interests.length > 0 && (
                          <div className="user-interests">
                            {user.interests.map((interest, i) => (
                              <span key={i} className="interest-tag">{interest}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </TinderCard>
                ))}
              </div>

              <div className="action-buttons">
                <button 
                  className="action-btn dislike-btn"
                  onClick={() => swipe('left')}
                  disabled={!canSwipe}
                >
                  ✕
                </button>
                <button 
                  className="action-btn like-btn"
                  onClick={() => swipe('right')}
                  disabled={!canSwipe}
                >
                  ♥
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
