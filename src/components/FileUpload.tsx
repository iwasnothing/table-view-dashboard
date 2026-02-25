'use client';

import { useState, useRef, useCallback } from 'react';
import GlassCard from './GlassCard';
import Spinner from './Spinner';
import { uploadFile } from '@/lib/api';

interface FileUploadProps {
  onUploadComplete: () => void;
}

export default function FileUpload({ onUploadComplete }: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    setIsUploading(true);
    setError('');
    setStatusMessage(`Uploading ${file.name}...`);

    try {
      await uploadFile(file);
      setStatusMessage('Upload complete!');
      setTimeout(() => {
        onUploadComplete();
      }, 600);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Upload failed';
      setError(message);
      setStatusMessage('');
      setIsUploading(false);
    }
  }, [onUploadComplete]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleClick = () => {
    if (!isUploading) fileInputRef.current?.click();
  };

  return (
    <div className="flex items-center justify-center min-h-screen fade-in">
      <GlassCard className="w-full max-w-lg p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-white mb-2">Analytics Dashboard</h1>
          <p className="text-sm text-white/50">Upload your data file to get started</p>
        </div>

        {isUploading ? (
          <div className="flex flex-col items-center justify-center py-12 fade-in">
            <Spinner />
            <p className="mt-4 text-sm text-white/70 animate-pulse">{statusMessage}</p>
          </div>
        ) : (
          <div
            className={`upload-zone rounded-xl p-12 text-center cursor-pointer ${isDragOver ? 'drag-over' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleClick}
          >
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleInputChange}
            />
            <div className="mb-4">
              <svg className="w-12 h-12 mx-auto text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <p className="text-sm text-white/60 mb-1">Drag & drop your file here</p>
            <p className="text-xs text-white/35">or click to browse</p>
          </div>
        )}

        {error && (
          <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-center">
            <p className="text-sm text-red-400">{error}</p>
            <button
              onClick={() => { setError(''); setIsUploading(false); }}
              className="mt-2 text-xs text-red-300 hover:text-red-200 underline"
            >
              Try again
            </button>
          </div>
        )}

        {!isUploading && (
          <div className="mt-6 text-center">
            <div className="flex items-center gap-3 justify-center mb-3">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs text-white/30">or</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>
            <button
              onClick={onUploadComplete}
              className="demo-button"
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Try with Demo Data
              </span>
            </button>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
