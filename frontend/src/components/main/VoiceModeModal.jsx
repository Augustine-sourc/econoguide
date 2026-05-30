import { useState } from 'react';
import { useVoiceRecorder } from '../../hooks/useVoiceRecorder';
import { transcribeAudio, explainQuestion } from '../../services/api';

function speakText(text) {
  return new Promise((resolve) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.onend = resolve;
    utterance.onerror = resolve;
    window.speechSynthesis.speak(utterance);
  });
}

const STATUS = {
  IDLE: 'idle',
  RECORDING: 'recording',
  THINKING: 'thinking',
  SPEAKING: 'speaking',
};

const statusLabel = {
  [STATUS.IDLE]: 'Hold the mic to speak',
  [STATUS.RECORDING]: 'Listening...',
  [STATUS.THINKING]: 'Thinking...',
  [STATUS.SPEAKING]: 'Speaking...',
};

export default function VoiceModeModal({ onClose, sessionId, onSessionUpdate, onNewMessage }) {
  const [status, setStatus] = useState(STATUS.IDLE);
  const [transcript, setTranscript] = useState('');
  const [aiText, setAiText] = useState('');
  const { recording, startRecording, stopRecording } = useVoiceRecorder();

  async function handleMicDown() {
    setTranscript('');
    setAiText('');
    await startRecording();
    setStatus(STATUS.RECORDING);
  }

  async function handleMicUp() {
    if (status !== STATUS.RECORDING) return;
    setStatus(STATUS.THINKING);

    try {
      const audioBlob = await stopRecording();

      // 1. transcribe
      const text = await transcribeAudio(audioBlob);
      setTranscript(text);
      onNewMessage({ role: 'user', content: text });

      // 2. explain
      const data = await explainQuestion({ question: text, sessionId });
      if (!sessionId) onSessionUpdate(data.sessionId);
      onNewMessage({ role: 'assistant', content: data.message });

      // strip json block before speaking
      const speakable = data.message.replace(/```json[\s\S]*?```/g, '').trim();
      setAiText(speakable);

      // 3. speak
      setStatus(STATUS.SPEAKING);
      await speakText(speakable);
      setStatus(STATUS.IDLE);
    } catch (err) {
      console.error(err);
      setStatus(STATUS.IDLE);
    }
  }

  const isActive = status === STATUS.RECORDING;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative flex flex-col items-center gap-8 rounded-3xl bg-[#bcc5e8] px-12 py-10 shadow-2xl w-96">
        {/* close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-indigo-400 hover:text-indigo-700 transition"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <h2 className="text-lg font-bold text-indigo-900">Voice Conversation</h2>

        {/* animated ring + mic */}
        <div className="relative flex items-center justify-center">
          {isActive && (
            <>
              <span className="absolute h-28 w-28 rounded-full bg-indigo-400/30 animate-ping" />
              <span className="absolute h-36 w-36 rounded-full bg-indigo-300/20 animate-ping [animation-delay:200ms]" />
            </>
          )}
          <button
            onMouseDown={handleMicDown}
            onMouseUp={handleMicUp}
            onTouchStart={handleMicDown}
            onTouchEnd={handleMicUp}
            disabled={status === STATUS.THINKING || status === STATUS.SPEAKING}
            className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full shadow-lg transition-all duration-150 ${
              isActive
                ? 'bg-red-500 scale-110'
                : 'bg-indigo-500 hover:bg-indigo-600'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="23" />
              <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
          </button>
        </div>

        <p className="text-sm text-indigo-700 font-medium">{statusLabel[status]}</p>

        {transcript && (
          <div className="w-full rounded-xl bg-white/60 px-4 py-3 text-sm text-gray-700">
            <span className="font-semibold text-indigo-600">You: </span>{transcript}
          </div>
        )}

        {aiText && (
          <div className="w-full rounded-xl bg-indigo-500/10 px-4 py-3 text-sm text-gray-800">
            <span className="font-semibold text-indigo-700">AI: </span>{aiText}
          </div>
        )}

      </div>
    </div>
  );
}
