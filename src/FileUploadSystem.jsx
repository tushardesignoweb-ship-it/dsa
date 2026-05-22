import React, { useState, useCallback, useRef } from 'react';
import { MdCloudUpload, MdClose, MdRefresh, MdCheckCircle, MdError } from 'react-icons/md';

const CHUNK_SIZE = 512 * 1024; // 512KB chunks
const SIMULATED_DELAY = 300; // ms per chunk
const FAILURE_PROBABILITY = 0.1; // 10% chance of failure per chunk for demo

const FileUploadSystem = () => {
  const [files, setFiles] = useState([]);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    addFiles(selectedFiles);
  };

  const addFiles = (selectedFiles) => {
    const newFiles = selectedFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      name: file.name,
      size: file.size,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      progress: 0,
      status: 'pending', // pending, uploading, completed, error
      error: null
    }));
    setFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (id) => {
    setFiles(prev => {
      const fileToRemove = prev.find(f => f.id === id);
      if (fileToRemove?.preview) URL.revokeObjectURL(fileToRemove.preview);
      return prev.filter(f => f.id !== id);
    });
  };

  const uploadFileChunked = async (fileObj) => {
    const { id, file } = fileObj;
    
    updateFileStatus(id, { status: 'uploading', progress: 0, error: null });

    const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
    let uploadedChunks = 0;

    for (let i = 0; i < totalChunks; i++) {
      // Check if file still exists in state (might have been removed)
      let currentFile;
      setFiles(prev => {
        currentFile = prev.find(f => f.id === id);
        return prev;
      });
      if (!currentFile || currentFile.status === 'error') return;

      const start = i * CHUNK_SIZE;
      const end = Math.min(file.size, start + CHUNK_SIZE);
      const chunk = file.slice(start, end);

      try {
        // Simulate chunk upload
        await new Promise((resolve, reject) => {
          setTimeout(() => {
            if (Math.random() < FAILURE_PROBABILITY) {
              reject(new Error("Network error during chunk upload"));
            } else {
              resolve();
            }
          }, SIMULATED_DELAY);
        });

        uploadedChunks++;
        const progress = Math.round((uploadedChunks / totalChunks) * 100);
        updateFileStatus(id, { progress });
      } catch (err) {
        updateFileStatus(id, { status: 'error', error: err.message });
        return;
      }
    }

    updateFileStatus(id, { status: 'completed', progress: 100 });
  };

  const updateFileStatus = (id, updates) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const startUploadAll = () => {
    files.forEach(f => {
      if (f.status === 'pending' || f.status === 'error') {
        uploadFileChunked(f);
      }
    });
  };

  const handleRetry = (fileObj) => {
    uploadFileChunked(fileObj);
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-gray-50 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Chunked File Upload System</h2>

      {/* Upload Zone */}
      <div 
        onClick={() => fileInputRef.current.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          addFiles(Array.from(e.dataTransfer.files));
        }}
        className="border-2 border-dashed border-blue-400 bg-blue-50 rounded-lg p-10 text-center cursor-pointer hover:bg-blue-100 transition mb-6"
      >
        <input 
          type="file" 
          multiple 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
        />
        <MdCloudUpload className="mx-auto text-blue-500 mb-2" size={48} />
        <p className="text-blue-700 font-medium">Click or Drag & Drop files here</p>
        <p className="text-xs text-blue-500 mt-1">Supports multiple files, chunked simulation with retry</p>
      </div>

      {/* Control Buttons */}
      {files.length > 0 && (
        <div className="flex justify-end mb-4">
          <button 
            onClick={startUploadAll}
            className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition flex items-center gap-2"
          >
            Start Uploads
          </button>
        </div>
      )}

      {/* File List */}
      <div className="space-y-4">
        {files.map(f => (
          <div key={f.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center gap-4">
            {/* Preview */}
            <div className="w-16 h-16 bg-gray-200 rounded flex-shrink-0 overflow-hidden flex items-center justify-center">
              {f.preview ? (
                <img src={f.preview} alt="preview" className="w-full h-full object-cover" />
              ) : (
                <span className="text-[10px] text-gray-500 font-bold uppercase">{f.name.split('.').pop()}</span>
              )}
            </div>

            {/* Info & Progress */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 truncate">{f.name}</h4>
                  <p className="text-xs text-gray-500">{formatSize(f.size)}</p>
                </div>
                <div className="flex items-center gap-2">
                  {f.status === 'completed' && <MdCheckCircle className="text-green-500" />}
                  {f.status === 'error' && <MdError className="text-red-500" title={f.error} />}
                  <button onClick={() => removeFile(f.id)} className="text-gray-400 hover:text-red-500">
                    <MdClose />
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                <div 
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    f.status === 'error' ? 'bg-red-500' : 
                    f.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${f.progress}%` }}
                ></div>
              </div>
              
              <div className="flex justify-between mt-1">
                <span className="text-[10px] text-gray-400 uppercase font-bold">{f.status}</span>
                <span className="text-[10px] text-gray-400 font-bold">{f.progress}%</span>
              </div>
            </div>

            {/* Action */}
            {f.status === 'error' && (
              <button 
                onClick={() => handleRetry(f)}
                className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition"
                title="Retry upload"
              >
                <MdRefresh size={20} />
              </button>
            )}
          </div>
        ))}
      </div>

      {files.length === 0 && (
        <p className="text-center text-gray-400 py-10">No files selected</p>
      )}
    </div>
  );
};

export default FileUploadSystem;
