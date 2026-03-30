import { useState, useRef } from 'react';
import { UploadCloud, CheckCircle2 } from 'lucide-react';

export default function FileUpload({ file, setFile }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selectedFile = e.dataTransfer.files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
      } else {
        alert('Please upload a PDF file.');
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div
      className={`relative w-full p-8 mt-2 border-2 border-dashed rounded-2xl transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer shadow-sm
        ${isDragOver 
          ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10' 
          : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:border-slate-400 dark:hover:border-slate-500'}
        ${file ? 'border-green-500/50 bg-green-50 dark:bg-green-500/5' : ''}
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="application/pdf"
        className="hidden"
      />

      {file ? (
        <div className="flex flex-col items-center space-y-3">
          <div className="p-3 bg-green-100 dark:bg-green-500/20 rounded-full shadow-sm">
            <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <p className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-xs">{file.name}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">Ready to analyze</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-4">
          <div className="p-4 bg-white dark:bg-slate-800 rounded-full shadow-md border border-slate-100 dark:border-slate-700">
            <UploadCloud className="w-8 h-8 text-brand-600 dark:text-brand-400" />
          </div>
          <div>
            <p className="text-slate-700 dark:text-slate-200 font-semibold">Click to upload or drag and drop</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">PDF Resume (max. 10MB)</p>
          </div>
        </div>
      )}
    </div>
  );
}
