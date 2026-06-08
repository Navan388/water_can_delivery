import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import { AuthContext } from '../../context/AuthContext';

const BuyerProfile = () => {
  const { user, setUser, logout } = useContext(AuthContext);
  const [profile, setProfile] = useState({ name: '', gender: '', email: '', profilePicture: '' });
  const [file, setFile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data } = await axios.get('http://localhost:5000/api/users/profile');
      setProfile(data);
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });
  
  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleSave = async () => {
    const formData = new FormData();
    formData.append('name', profile.name);
    formData.append('gender', profile.gender);
    if (file) formData.append('profilePicture', file);

    try {
      const { data } = await axios.put('http://localhost:5000/api/users/profile', formData);
      setProfile(data);
      setIsEditing(false);
      // Update context user info
      const updatedUser = { ...user, name: data.name, profilePicture: data.profilePicture };
      setUser(updatedUser);
      localStorage.setItem('userInfo', JSON.stringify(updatedUser));
      alert('Profile updated successfully');
    } catch (error) {
      console.error(error);
      alert('Failed to update profile');
    }
  };

  const handleDeleteAccount = async () => {
    try {
      await axios.delete('http://localhost:5000/api/users/profile');
      logout();
    } catch (error) {
      console.error(error);
      alert('Failed to delete account');
    }
  };

  return (
    <div className="container">
      <Navbar role="Buyer" />
      
      <div className="glass" style={{ maxWidth: '600px', margin: '2rem auto', padding: '2rem' }}>
        <h2 className="text-gradient" style={{ marginBottom: '1.5rem' }}>Buyer Profile</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
          <img 
            src={profile.profilePicture ? `http://localhost:5000${profile.profilePicture}` : 'https://via.placeholder.com/100'} 
            alt="Profile" 
            style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginBottom: '1rem', border: '3px solid var(--primary)' }} 
          />
          {isEditing && <input type="file" onChange={handleFileChange} style={{ marginBottom: '1rem' }} />}
        </div>

        <div className="input-group">
          <label>Name</label>
          <input type="text" name="name" value={profile.name} onChange={handleChange} className="input-field" disabled={!isEditing} />
        </div>
        <div className="input-group">
          <label>Email (Cannot edit)</label>
          <input type="email" value={profile.email} className="input-field" disabled />
        </div>
        <div className="input-group">
          <label>Gender</label>
          <select name="gender" value={profile.gender} onChange={handleChange} className="input-field" disabled={!isEditing}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          {isEditing ? (
            <>
              <button className="btn" onClick={handleSave}>Save</button>
              <button className="btn btn-outline" onClick={() => setIsEditing(false)}>Cancel</button>
            </>
          ) : (
            <button className="btn" onClick={() => setIsEditing(true)}>Edit Profile</button>
          )}
        </div>

        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
          <button className="btn btn-danger" onClick={() => setShowConfirm(true)}>Delete Account</button>
        </div>
      </div>

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-content glass" style={{ textAlign: 'center', maxWidth: '400px' }}>
            <h3>Are you sure?</h3>
            <p style={{ margin: '1rem 0', color: 'var(--text-muted)' }}>This action cannot be undone. All your data will be permanently removed.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-danger" onClick={handleDeleteAccount}>Delete</button>
              <button className="btn btn-outline" onClick={() => setShowConfirm(false)}>Undo</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuyerProfile;
