'use client';

import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const [isUploaded, setIsUploaded] = useState(false);

  return (
    <>
      <div className="mesh-gradient">
        <div className="mesh-blob-1" />
        <div className="mesh-blob-2" />
        <div className="mesh-blob-3" />
      </div>

      <div className="relative z-10">
        {isUploaded ? (
          <Dashboard />
        ) : (
          <FileUpload onUploadComplete={() => setIsUploaded(true)} />
        )}
      </div>
    </>
  );
}
