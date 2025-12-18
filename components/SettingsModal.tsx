import React, { useState, useEffect } from 'react';

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
    apiKey: string | null;
    setApiKey: (key: string | null) => void;
    modelId: string;
    setModelId: (model: string) => void;
}

const AVAILABLE_MODELS = [
    { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash' },
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash (Recommended)' },
    { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro' },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
    isOpen,
    onClose,
    apiKey,
    setApiKey,
    modelId,
    setModelId
}) => {
    const [tempKey, setTempKey] = useState('');
    const [isKeySaved, setIsKeySaved] = useState(false);

    useEffect(() => {
        if (apiKey) {
            setIsKeySaved(true);
            setTempKey(''); // Hide the key
        } else {
            setIsKeySaved(false);
        }
    }, [apiKey]);

    // Close on Escape key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    const handleSaveKey = () => {
        if (tempKey.trim().length > 0) {
            setApiKey(tempKey.trim());
            setIsKeySaved(true);
            setTempKey('');
        }
    };

    const handleResetKey = () => {
        setApiKey(null);
        setIsKeySaved(false);
        setTempKey('');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 transform transition-all scale-100 border border-slate-100">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-primary">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        설정
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="space-y-6">
                    {/* Section 1: API Key */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Google Gemini API Key</label>

                        {isKeySaved ? (
                            <div className="flex items-center justify-between bg-green-50 border border-green-200 p-3 rounded-lg">
                                <div className="flex items-center gap-2 text-green-700">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                                    </svg>
                                    <span className="font-medium text-sm">API Key 설정됨</span>
                                </div>
                                <button
                                    onClick={handleResetKey}
                                    className="text-xs font-semibold text-red-600 hover:text-red-800 underline"
                                >
                                    재설정
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <input
                                    type="password"
                                    value={tempKey}
                                    onChange={(e) => setTempKey(e.target.value)}
                                    placeholder="AI Studio에서 발급받은 키 입력"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                                />
                                <p className="text-xs text-slate-500">
                                    * 키는 브라우저에만 저장되며 서버로 전송되지 않습니다.
                                </p>
                                <div className="flex justify-end">
                                    <button
                                        onClick={handleSaveKey}
                                        disabled={tempKey.length === 0}
                                        className="px-4 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        적용
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="border-t border-slate-100"></div>

                    {/* Section 2: Model Selection */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">사용 모델 (Model)</label>
                        <select
                            value={modelId}
                            onChange={(e) => setModelId(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-white"
                        >
                            {AVAILABLE_MODELS.map(model => (
                                <option key={model.id} value={model.id}>{model.name}</option>
                            ))}
                        </select>
                        <p className="text-xs text-slate-500 mt-2">
                            * 2.5 Flash 모델이 속도와 성능 면에서 권장됩니다.
                        </p>
                    </div>
                </div>

                <div className="mt-8 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 shadow-lg shadow-primary/30 transition-all hover:scale-[1.02]"
                    >
                        완료
                    </button>
                </div>
            </div>
        </div>
    );
};
