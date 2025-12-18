import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { StyleSelector } from './components/StyleSelector';
import { Loading } from './components/Loading';
import { Results } from './components/Results';
import { SettingsModal } from './components/SettingsModal';
import { AppStatus, ProcessingError, SummaryStyle } from './types';
import { convertPdfToImages } from './services/pdfService';
import { translateAndSummarize } from './services/geminiService';

interface ResultData {
  style: SummaryStyle;
  content: string;
}

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [results, setResults] = useState<ResultData[]>([]);
  const [error, setError] = useState<ProcessingError | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string>('');

  // Settings State
  const [apiKey, setApiKey] = useState<string | null>(localStorage.getItem('gemini_api_key'));
  const [modelId, setModelId] = useState<string>(localStorage.getItem('gemini_model_id') || 'gemini-2.5-flash');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Selection State
  const [file, setFile] = useState<File | null>(null);
  const [selectedStyles, setSelectedStyles] = useState<SummaryStyle[]>(['academic']);

  // Persist Settings
  useEffect(() => {
    if (apiKey) localStorage.setItem('gemini_api_key', apiKey);
    else localStorage.removeItem('gemini_api_key');
  }, [apiKey]);

  useEffect(() => {
    localStorage.setItem('gemini_model_id', modelId);
  }, [modelId]);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setError(null);
  };

  const handleToggleStyle = (style: SummaryStyle) => {
    setSelectedStyles(prev => {
      if (prev.includes(style)) {
        return prev.filter(s => s !== style);
      } else {
        return [...prev, style];
      }
    });
  };

  const handleStartAnalysis = useCallback(async () => {
    if (!file || selectedStyles.length === 0) return;

    if (!apiKey) {
      setIsSettingsOpen(true);
      setError({ message: "API Key가 설정되지 않았습니다. 설정 아이콘을 눌러 키를 입력해주세요." });
      return;
    }

    try {
      setError(null);
      setStatus(AppStatus.READING_PDF);
      setResults([]);
      setLoadingMessage('PDF를 이미지로 변환하여 분석 준비 중입니다...');

      // Step 1: Convert PDF to Images (Multimodal)
      const pdfImages = await convertPdfToImages(file);

      // Step 2: AI Processing Loop
      setStatus(AppStatus.PROCESSING_AI);

      const newResults: ResultData[] = [];
      const total = selectedStyles.length;

      for (let i = 0; i < total; i++) {
        const style = selectedStyles[i];
        setLoadingMessage(`${style} 스타일 생성 중... (${i + 1}/${total})`);

        try {
          const aiResult = await translateAndSummarize(pdfImages, style, apiKey, modelId);
          newResults.push({ style, content: aiResult });
        } catch (innerErr) {
          console.error(`Error processing style ${style}`, innerErr);
          newResults.push({ style, content: `Error generating ${style}: ${(innerErr as any).message}` });
        }
      }

      setResults(newResults);
      setStatus(AppStatus.SUCCESS);

    } catch (err: any) {
      console.error(err);
      setError({ message: err.message || "알 수 없는 오류가 발생했습니다." });
      setStatus(AppStatus.ERROR);
    }
  }, [file, selectedStyles, apiKey, modelId]);

  const handleReset = () => {
    setStatus(AppStatus.IDLE);
    setResults([]);
    setError(null);
    setFile(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header onOpenSettings={() => setIsSettingsOpen(true)} />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        setApiKey={setApiKey}
        modelId={modelId}
        setModelId={setModelId}
      />

      <main className="flex-1 w-full px-4 flex flex-col items-center">

        {/* Error Notification */}
        {status === AppStatus.ERROR && error && (
          <div className="w-full max-w-2xl mt-8 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-start justify-between rounded shadow-sm">
            <div>
              <p className="font-bold">오류 발생</p>
              <p>{error.message}</p>
            </div>
            <button onClick={handleReset} className="text-red-500 hover:text-red-800 font-semibold text-sm underline">
              다시 시도
            </button>
          </div>
        )}

        {/* State: Configuration (File Select + Style Select) */}
        {status === AppStatus.IDLE && (
          <div className="w-full flex flex-col items-center pb-20">
            <FileUpload
              status={status}
              onFileSelect={handleFileSelect}
              hasFile={!!file}
              selectedFileName={file ? file.name : null}
            />

            <div className="w-full max-w-5xl mx-auto border-t border-slate-200 my-6"></div>

            <StyleSelector
              selectedStyles={selectedStyles}
              onToggle={handleToggleStyle}
              disabled={false}
            />

            {/* Main Action Button */}
            <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 p-4 flex justify-center z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
              <button
                onClick={handleStartAnalysis}
                disabled={!file || selectedStyles.length === 0}
                className={`
                  w-full max-w-md px-8 py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 transition-all
                  ${file && selectedStyles.length > 0
                    ? 'bg-primary text-white hover:bg-blue-600 hover:shadow-primary/40 hover:-translate-y-1'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'}
                `}
              >
                {file && selectedStyles.length > 0 ? (
                  <>
                    <span>✨ {selectedStyles.length}개 스타일로 일괄 번역 실행</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                    </svg>
                  </>
                ) : (
                  <span>파일 선택 및 스타일 지정 필요</span>
                )}
              </button>
            </div>
          </div>
        )}

        {/* State: Loading */}
        {(status === AppStatus.READING_PDF || status === AppStatus.PROCESSING_AI) && (
          <div className="w-full flex-1 flex items-center justify-center">
            <Loading status={status} progressMessage={loadingMessage} />
          </div>
        )}

        {/* State: Results */}
        {status === AppStatus.SUCCESS && (
          <div className="w-full flex flex-col items-center">
            <div className="w-full max-w-5xl mx-auto flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">분석 결과 ({results.length}건)</h2>
              <button
                onClick={handleReset}
                className="text-sm font-semibold text-primary hover:underline"
              >
                ↩ 처음으로 돌아가기
              </button>
            </div>
            <Results results={results} originalFileName={file?.name || "document.pdf"} />
          </div>
        )}

      </main>
    </div>
  );
};

export default App;