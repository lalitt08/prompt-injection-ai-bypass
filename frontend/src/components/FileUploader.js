import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import Card from './ui/Card';
import Button from './ui/Button';

const FileUploader = ({ onFileSelect, selectedFile, className }) => {
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      // Handle rejected files
      return;
    }
    
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    maxFiles: 1,
    multiple: false,
    maxSize: 20 * 1024 * 1024 // 20MB
  });

  const removeFile = () => {
    onFileSelect(null);
  };

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {selectedFile ? (
          <motion.div
            key="file-selected"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="border-green-500 bg-green-500/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="text-4xl">📄</div>
                  <div>
                    <h3 className="font-mono font-semibold text-green-400">
                      🎯 TARGET ACQUIRED
                    </h3>
                    <p className="font-mono text-sm text-[var(--text-primary)]">
                      {selectedFile.name}
                    </p>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      📊 SIZE: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • STATUS: READY FOR INJECTION
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={removeFile}
                  className="text-red-400 hover:text-red-300"
                >
                  [REMOVE]
                </Button>
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="file-upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div
              {...getRootProps()}
              className={clsx(
                'relative overflow-hidden rounded-xl border-2 border-dashed p-12 text-center transition-all duration-300 cursor-pointer',
                isDragActive 
                  ? 'border-[var(--accent-1)] bg-[var(--accent-1)]/10 scale-102' 
                  : 'border-[var(--surface-solid)] hover:border-[var(--accent-1)] hover:bg-[var(--surface)]'
              )}
            >
              <input {...getInputProps()} />
              
              {/* Scanning effect when dragging */}
              {isDragActive && (
                <motion.div
                  className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--accent-1)] to-transparent"
                  animate={{ y: [0, 300] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              )}
              
              <div className="space-y-6">
                <motion.div
                  animate={isDragActive ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5, repeat: isDragActive ? Infinity : 0 }}
                  className="text-6xl"
                >
                  {isDragActive ? '🎯' : '📄'}
                </motion.div>
                
                <div className="space-y-3">
                  <h3 className="font-mono text-xl font-bold text-[var(--text-primary)]">
                    {isDragActive ? "[ SCANNING TARGET... ]" : "[ DRAG & DROP PDF TARGET ]"}
                  </h3>
                  <p className="font-mono text-[var(--text-muted)]">
                    {isDragActive 
                      ? "🔄 Analyzing document structure..." 
                      : "Drop a PDF here or click to browse. Max 20 MB."
                    }
                  </p>
                </div>
                
                <Button
                  variant="secondary"
                  size="lg"
                  className="font-mono"
                >
                  {isDragActive ? "DROP TO SCAN" : "SELECT TARGET FILE"}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Info Panel */}
      <Card className="mt-4 bg-blue-500/10 border-blue-500/30">
        <div className="flex items-start space-x-3">
          <div className="text-blue-400 text-lg">🔒</div>
          <div className="space-y-1">
            <p className="font-mono text-sm text-blue-300">
              <strong>SECURITY PROTOCOL:</strong> PDF files only • Max 20MB • Local processing
            </p>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              ⚡ Files auto-deleted after injection • Zero data retention • Maximum stealth
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default FileUploader;