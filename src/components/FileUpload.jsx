import React, { useCallback, useState } from 'react';

const FileUpload = ({ files, onChange, error, maxFiles = 5, maxSize = 5 * 1024 * 1024 }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});

  // Allowed file types
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  const allowedExtensions = ['.jpg', '.jpeg', '.png'];

  const validateFile = (file) => {
    const errors = [];
    
    // Check file type
    if (!allowedTypes.includes(file.type)) {
      errors.push(`File type not supported. Only JPEG and PNG files are allowed.`);
    }
    
    // Check file size (5MB limit)
    if (file.size > maxSize) {
      errors.push(`File size too large. Maximum size is ${maxSize / (1024 * 1024)}MB.`);
    }
    
    // Check if file already exists
    const fileExists = files.some(existingFile => 
      existingFile.name === file.name && existingFile.size === file.size
    );
    
    if (fileExists) {
      errors.push(`File "${file.name}" already exists.`);
    }
    
    return errors;
  };

  const addFiles = useCallback((newFiles) => {
    const validFiles = [];
    const errors = [];
    
    Array.from(newFiles).forEach(file => {
      const fileErrors = validateFile(file);
      
      if (fileErrors.length === 0) {
        validFiles.push(file);
      } else {
        errors.push(...fileErrors);
      }
    });
    
    // Show errors if any
    if (errors.length > 0) {
      alert('File validation errors:\n' + errors.join('\n'));
    }
    
    // Add valid files
    if (validFiles.length > 0) {
      const updatedFiles = [...files, ...validFiles];
      
      // Limit total files
      if (updatedFiles.length > maxFiles) {
        alert(`Maximum ${maxFiles} files allowed. Only the first ${maxFiles} files will be uploaded.`);
        updatedFiles.splice(maxFiles);
      }
      
      onChange(updatedFiles);
    }
  }, [files, onChange, maxFiles, maxSize]);

  const removeFile = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    onChange(updatedFiles);
    
    // Clear progress for removed file
    const newProgress = { ...uploadProgress };
    delete newProgress[index];
    setUploadProgress(newProgress);
  };

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const droppedFiles = e.dataTransfer.files;
    addFiles(droppedFiles);
  }, [addFiles]);

  const handleFileSelect = (e) => {
    const selectedFiles = e.target.files;
    addFiles(selectedFiles);
    
    // Reset input value to allow selecting the same file again
    e.target.value = '';
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileType) => {
    if (fileType.includes('jpeg') || fileType.includes('jpg')) {
      return '🖼️';
    } else if (fileType.includes('png')) {
      return '🖼️';
    }
    return '📄';
  };

  return (
    <div className="file-upload-container">
      {/* Drag & Drop Zone */}
      <div
        className={`drag-drop-zone ${isDragOver ? 'drag-over' : ''} ${error ? 'error' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="drag-drop-content">
          <div className="upload-icon">📁</div>
          <p className="drag-text">
            {isDragOver ? 'Drop files here' : 'Drag & drop files here'}
          </p>
          <p className="upload-text">or</p>
          <label className="file-input-label">
            <input
              type="file"
              multiple
              accept=".jpg,.jpeg,.png"
              onChange={handleFileSelect}
              className="file-input"
            />
            <span className="browse-btn">Browse Files</span>
          </label>
          <p className="file-info">
            Supported: JPEG, PNG (Max: {maxFiles} files, {maxSize / (1024 * 1024)}MB each)
          </p>
        </div>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="file-list">
          <h4>Selected Files ({files.length}/{maxFiles})</h4>
          {files.map((file, index) => (
            <div key={`${file.name}-${index}`} className="file-item">
              <div className="file-info">
                <span className="file-icon">{getFileIcon(file.type)}</span>
                <div className="file-details">
                  <span className="file-name">{file.name}</span>
                  <span className="file-size">{formatFileSize(file.size)}</span>
                </div>
              </div>
              <button
                type="button"
                className="remove-file-btn"
                onClick={() => removeFile(index)}
                title="Remove file"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="file-error">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      {/* Upload Progress */}
      {Object.keys(uploadProgress).length > 0 && (
        <div className="upload-progress">
          {Object.entries(uploadProgress).map(([index, progress]) => (
            <div key={index} className="progress-item">
              <span className="progress-file">{files[index]?.name}</span>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <span className="progress-text">{progress}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
