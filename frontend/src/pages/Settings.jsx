import React, { useState } from 'react';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import ErrorAlert from '../components/ErrorAlert';
import { User, Lock, Image, Save } from 'lucide-react';

const Settings = () => {
  const { user, updateUserProfile } = useAuth();

  // Account details form
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [accountMsg, setAccountMsg] = useState(null);
  const [accountErr, setAccountErr] = useState(null);

  // Avatar form
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarMsg, setAvatarMsg] = useState(null);

  // Cover image form
  const [coverFile, setCoverFile] = useState(null);
  const [coverMsg, setCoverMsg] = useState(null);

  // Password form
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passMsg, setPassMsg] = useState(null);
  const [passErr, setPassErr] = useState(null);

  const handleUpdateAccount = async (e) => {
    e.preventDefault();
    setAccountMsg(null);
    setAccountErr(null);
    try {
      const res = await authService.updateAccountDetails({ fullName, email });
      updateUserProfile(res.data);
      setAccountMsg('Account details updated successfully!');
    } catch (err) {
      setAccountErr(err.response?.data?.message || 'Failed to update account details');
    }
  };

  const handleUpdateAvatar = async (e) => {
    e.preventDefault();
    if (!avatarFile) return;
    setAvatarMsg(null);
    const formData = new FormData();
    formData.append('avatar', avatarFile);
    try {
      const res = await authService.updateAvatar(formData);
      updateUserProfile(res.data);
      setAvatarMsg('Avatar updated successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update avatar');
    }
  };

  const handleUpdateCover = async (e) => {
    e.preventDefault();
    if (!coverFile) return;
    setCoverMsg(null);
    const formData = new FormData();
    formData.append('coverImage', coverFile);
    try {
      const res = await authService.updateCoverImage(formData);
      updateUserProfile(res.data);
      setCoverMsg('Cover image updated successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update cover image');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPassMsg(null);
    setPassErr(null);
    try {
      await authService.changePassword({ oldPassword, newPassword });
      setOldPassword('');
      setNewPassword('');
      setPassMsg('Password changed successfully!');
    } catch (err) {
      setPassErr(err.response?.data?.message || 'Failed to change password');
    }
  };

  return (
    <div style={{ maxWidth: '800px' }}>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '1.5rem' }}>Account Settings</h1>

      {/* Account Info Form */}
      <div className="video-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <User size={18} color="var(--accent-primary)" />
          <span>Profile Details</span>
        </h2>

        <ErrorAlert message={accountErr} onClose={() => setAccountErr(null)} />
        {accountMsg && <p style={{ color: '#4ade80', fontSize: '0.85rem', marginBottom: '1rem' }}>{accountMsg}</p>}

        <form onSubmit={handleUpdateAccount}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-sm">
            <Save size={16} />
            <span>Save Profile</span>
          </button>
        </form>
      </div>

      {/* Images Update Form */}
      <div className="video-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Image size={18} color="#ec4899" />
          <span>Channel Branding</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {/* Avatar Form */}
          <form onSubmit={handleUpdateAvatar}>
            <div className="form-group">
              <label className="form-label">Update Avatar</label>
              <input
                type="file"
                accept="image/*"
                className="form-control"
                onChange={(e) => setAvatarFile(e.target.files[0])}
                required
              />
            </div>
            {avatarMsg && <p style={{ color: '#4ade80', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{avatarMsg}</p>}
            <button type="submit" className="btn btn-secondary btn-sm" disabled={!avatarFile}>
              Upload New Avatar
            </button>
          </form>

          {/* Cover Form */}
          <form onSubmit={handleUpdateCover}>
            <div className="form-group">
              <label className="form-label">Update Cover Image</label>
              <input
                type="file"
                accept="image/*"
                className="form-control"
                onChange={(e) => setCoverFile(e.target.files[0])}
                required
              />
            </div>
            {coverMsg && <p style={{ color: '#4ade80', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{coverMsg}</p>}
            <button type="submit" className="btn btn-secondary btn-sm" disabled={!coverFile}>
              Upload New Cover
            </button>
          </form>
        </div>
      </div>

      {/* Password Form */}
      <div className="video-card" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Lock size={18} color="#eab308" />
          <span>Change Password</span>
        </h2>

        <ErrorAlert message={passErr} onClose={() => setPassErr(null)} />
        {passMsg && <p style={{ color: '#4ade80', fontSize: '0.85rem', marginBottom: '1rem' }}>{passMsg}</p>}

        <form onSubmit={handleChangePassword}>
          <div className="form-group">
            <label className="form-label">Old Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">New Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-sm">
            <Lock size={16} />
            <span>Update Password</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Settings;
