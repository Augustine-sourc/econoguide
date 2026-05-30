import { useState, useRef } from 'react';
import { analyzeBill } from '../../services/api';

export default function BillAnalyzer({ onClose, onAnalysisComplete }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  function handleFileChange(e) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setError(null);
    if (selected.type.startsWith('image/')) {
      setPreview(URL.createObjectURL(selected));
    } else {
      setPreview(null);
    }
  }

  async function handleAnalyze() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeBill(file);
      onAnalysisComplete(file.name, analysis);
      onClose();
    } catch (err) {
      setError('Could not analyze the bill. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative flex flex-col w-[460px] max-h-[90vh] rounded-2xl bg-[#dde3f5] shadow-2xl overflow-hidden">

        {/* header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-indigo-200">
          <div>
            <h2 className="text-base font-bold text-indigo-900">Bill Analyzer</h2>
            <p className="text-xs text-indigo-500">Upload your ECG or Ghana Water bill</p>
          </div>
          <button onClick={onClose} className="text-indigo-400 hover:text-indigo-700 transition">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">

          {/* upload area */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-indigo-300 bg-white/50 py-8 hover:bg-indigo-50 transition"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400">
              <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
            </svg>
            <div className="text-center">
              <p className="text-sm font-semibold text-indigo-700">
                {file ? file.name : 'Click to upload your bill'}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">JPG, PNG, or PDF — ECG or Ghana Water bills</p>
            </div>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,application/pdf"
            className="hidden"
            onChange={handleFileChange}
          />

          {/* image preview */}
          {preview && (
            <div className="rounded-xl overflow-hidden border border-indigo-200">
              <img src={preview} alt="Bill preview" className="w-full max-h-48 object-contain bg-white" />
            </div>
          )}

          {/* what to expect */}
          {!file && (
            <div className="rounded-xl bg-white/60 px-4 py-4 flex flex-col gap-2">
              <p className="text-xs font-bold text-indigo-700 uppercase tracking-wide mb-1">What you'll get</p>
              {[
                '📋 Line-by-line breakdown of every charge',
                '🚨 Flags on anything unusually high',
                '💡 Practical saving tips for Ghana',
                '❓ Open Q&A about your bill in the chat',
              ].map((item) => (
                <p key={item} className="text-sm text-gray-600">{item}</p>
              ))}
            </div>
          )}

          {error && (
            <p className="text-sm text-red-500 text-center">{error}</p>
          )}

          <button
            onClick={handleAnalyze}
            disabled={!file || loading}
            className="w-full rounded-xl bg-indigo-500 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? 'Analyzing...' : 'Analyze My Bill'}
          </button>
        </div>
      </div>
    </div>
  );
}
