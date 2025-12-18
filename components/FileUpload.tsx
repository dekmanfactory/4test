import React, { ChangeEvent } from 'react';
import { AppStatus } from '../types';

interface FileUploadProps {
  status: AppStatus;
  onFileSelect: (file: File) => void;
  hasFile: boolean;
  selectedFileName: string | null;
}

export const FileUpload: React.FC<FileUploadProps> = ({ status, onFileSelect, hasFile, selectedFileName }) => {
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  const isLoading = status === AppStatus.READING_PDF || status === AppStatus.PROCESSING_AI;

  return (
    <div className="w-full max-w-5xl mx-auto my-6 text-center">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">1. 논문 업로드</h2>
      <p className="text-slate-500 mb-6 text-sm">
        번역할 PDF 파일을 선택해주세요. (최대 20MB)
      </p>

      {/* File Drop/Input Zone */}
      <div className={`relative group border-2 border-dashed rounded-xl p-6 transition-all duration-300 mb-4 mx-auto max-w-2xl
        ${isLoading ? 'border-slate-200 bg-slate-50 opacity-50 cursor-not-allowed' : 'border-primary/30 hover:border-primary bg-white hover:bg-blue-50/50'}`}>
        
        <input 
          type="file" 
          accept="application/pdf"
          onChange={handleFileChange}
          disabled={isLoading}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed z-10"
        />
        
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className={`p-3 rounded-full bg-blue-50 text-primary transition-transform duration-300 ${!isLoading && 'group-hover:scale-110'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </div>
          <div>
            <span className="text-base font-semibold text-slate-700 block">
              {hasFile ? '파일 변경하기' : 'PDF 파일 선택하기'}
            </span>
          </div>
        </div>
      </div>

      {/* Selected File Indicator */}
      {hasFile && selectedFileName && (
        <div className="animate-fade-in-up inline-flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-primary/20 shadow-sm">
          <div className="bg-green-100 text-green-600 p-1 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="text-sm font-medium text-slate-700 truncate max-w-[200px]">{selectedFileName}</span>
        </div>
      )}
    </div>
  );
};