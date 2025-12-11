'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  FileText, 
  X, 
  AlertCircle,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { getFileType, formatFileSize, generateId } from '@/lib/document-parser';
import { Contract } from '@/types';

interface FileUploadProps {
  onFileSelect: (contract: Contract) => void;
  isProcessing?: boolean;
}

export default function FileUpload({ onFileSelect, isProcessing = false }: FileUploadProps) {
  const [error, setError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setError(null);
    
    if (acceptedFiles.length === 0) {
      return;
    }

    const file = acceptedFiles[0];
    const fileType = getFileType(file);

    if (!fileType) {
      setError('Please upload a PDF or DOCX file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    setSelectedFile(file);

    const contract: Contract = {
      id: generateId(),
      fileName: file.name,
      fileSize: file.size,
      fileType: fileType,
      uploadedAt: new Date(),
      content: '', // Will be filled by API
      status: 'uploading',
    };

    onFileSelect(contract);
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
    },
    maxFiles: 1,
    disabled: isProcessing,
  });

  const clearFile = () => {
    setSelectedFile(null);
    setError(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!selectedFile ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div
              {...getRootProps()}
              className={`
                dropzone rounded-2xl p-12 cursor-pointer
                bg-[var(--slate)] border-2 border-dashed
                transition-all duration-300
                ${isDragActive ? 'border-[var(--gold)] bg-[rgba(212,168,85,0.05)]' : 'border-[var(--slate-border)]'}
                ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'hover:border-[var(--gold)] hover:bg-[rgba(212,168,85,0.02)]'}
              `}
            >
            <input {...getInputProps()} />
            
            <div className="flex flex-col items-center justify-center text-center">
              <motion.div
                className={`
                  w-20 h-20 rounded-full flex items-center justify-center mb-6
                  ${isDragActive ? 'bg-[var(--gold)]' : 'bg-[var(--slate-light)]'}
                  transition-colors duration-300
                `}
                animate={{ 
                  scale: isDragActive ? 1.1 : 1,
                  rotate: isDragActive ? 5 : 0 
                }}
              >
                <Upload 
                  className={`w-10 h-10 ${isDragActive ? 'text-[var(--background)]' : 'text-[var(--gold)]'}`} 
                />
              </motion.div>

              <h3 className="text-xl font-semibold text-white mb-2">
                {isDragActive ? 'Drop your contract here' : 'Upload Contract'}
              </h3>
              
              <p className="text-gray-400 mb-4">
                Drag & drop your contract or{' '}
                <span className="text-[var(--gold)] underline">browse files</span>
              </p>

              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  PDF
                </span>
                <span className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  DOCX
                </span>
                <span>Max 10MB</span>
              </div>
            </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="selected"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="rounded-2xl p-6 bg-[var(--slate)] border border-[var(--slate-border)]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[var(--gold)]/10 flex items-center justify-center">
                  <FileText className="w-7 h-7 text-[var(--gold)]" />
                </div>
                <div>
                  <h4 className="font-semibold text-white truncate max-w-[300px]">
                    {selectedFile.name}
                  </h4>
                  <p className="text-sm text-gray-400">
                    {formatFileSize(selectedFile.size)} • {getFileType(selectedFile)?.toUpperCase()}
                  </p>
                </div>
              </div>

              {isProcessing ? (
                <div className="flex items-center gap-2 text-[var(--gold)]">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="text-sm">Analyzing...</span>
                </div>
              ) : (
                <button
                  onClick={clearFile}
                  className="p-2 rounded-lg hover:bg-[var(--slate-light)] transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              )}
            </div>

            {isProcessing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4"
              >
                <div className="h-2 bg-[var(--slate-light)] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full progress-bar"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3, ease: 'easeInOut' }}
                  />
                </div>
                <p className="text-sm text-gray-400 mt-2 text-center">
                  AI is scanning for risky clauses...
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-400 text-sm">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

