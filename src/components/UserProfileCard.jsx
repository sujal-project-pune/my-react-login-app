import React from 'react';

const UserProfileCard = ({ user }) => {
  return (
    <div className="user-profile-card">
      <h2>User Profile</h2>
      {user ? (
        <div>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          {/* Add more user details as needed */}
        </div>
      ) : (
        <p>No user logged in</p>
      )}
    </div>
  );
};

export default UserProfileCard;
