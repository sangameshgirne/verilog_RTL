import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import Navbar from '../Navbar/Navbar';
import { connectionAPI } from '../../utils/api';
import './ConnectionRequests.css';

const ConnectionRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await connectionAPI.getConnectionRequests();
      setRequests(response.data);
    } catch (error) {
      toast.error('Failed to load connection requests');
    } finally {
      setLoading(false);
    }
  };

  const handleResponse = async (requestId, action) => {
    try {
      await connectionAPI.respondToRequest(requestId, action);
      setRequests(requests.filter(req => req._id !== requestId));
      toast.success(`Request ${action}ed successfully`);
    } catch (error) {
      toast.error(`Failed to ${action} request`);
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
      <div className="requests-container">
        <h1 className="page-title">Connection Requests</h1>

        {requests.length === 0 ? (
          <div className="no-requests">
            <div className="empty-state">
              <span className="empty-icon">📭</span>
              <h2>No pending requests</h2>
              <p>You don't have any connection requests at the moment.</p>
            </div>
          </div>
        ) : (
          <div className="requests-list">
            {requests.map((request) => (
              <div key={request._id} className="request-card">
                <div 
                  className="request-photo"
                  style={{
                    backgroundImage: request.from.photos && request.from.photos[0]
                      ? `url(${request.from.photos[0]})`
                      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  }}
                >
                  {(!request.from.photos || !request.from.photos[0]) && (
                    <div className="request-avatar">
                      {request.from.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="request-info">
                  <h3>{request.from.name}, {request.from.age}</h3>
                  {request.from.bio && <p className="request-bio">{request.from.bio}</p>}
                  
                  {request.from.interests && request.from.interests.length > 0 && (
                    <div className="request-interests">
                      {request.from.interests.slice(0, 3).map((interest, i) => (
                        <span key={i} className="interest-tag">{interest}</span>
                      ))}
                    </div>
                  )}

                  <div className="request-date">
                    Requested {new Date(request.createdAt).toLocaleDateString()}
                  </div>

                  <div className="request-actions">
                    <button
                      className="btn btn-success"
                      onClick={() => handleResponse(request._id, 'accept')}
                    >
                      Accept
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleResponse(request._id, 'reject')}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ConnectionRequests;
