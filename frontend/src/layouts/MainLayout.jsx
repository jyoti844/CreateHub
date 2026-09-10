import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import UploadVideoModal from '../components/UploadVideoModal';

const MainLayout = () => {
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  return (
    <div className="app-container">
      <Navbar onOpenUploadModal={() => setIsUploadOpen(true)} />
      <div className="main-content">
        <Sidebar />
        <main className="page-wrapper">
          <Outlet />
        </main>
      </div>

      <UploadVideoModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onVideoUploaded={() => {
          // Trigger refresh if needed or dispatch event
          window.dispatchEvent(new Event('video-uploaded'));
        }}
      />
    </div>
  );
};

export default MainLayout;
