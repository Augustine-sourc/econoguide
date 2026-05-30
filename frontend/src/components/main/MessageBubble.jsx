import { parseMessage } from '../../utils/parseMessage';
import ChartBlock from './ChartBlock';

export default function MessageBubble({ role, content, onShowChart }) {
  const isUser = role === 'user';
  const { text, chartData } = isUser ? { text: content, chartData: null } : parseMessage(content);

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-indigo-500 text-white text-xs font-bold mr-2 mt-1">
          AI
        </div>
      )}
      <div className={`max-w-[75%] ${isUser ? '' : 'flex-1'}`}>
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-indigo-500 text-white rounded-tr-sm'
              : 'bg-white/70 text-gray-800 rounded-tl-sm'
          }`}
        >
          {text}
        </div>

        {/* chart rendered if AI returned chart data */}
        {chartData && <ChartBlock chartData={chartData} />}

        {/* show chart button only on AI messages that have no chart yet */}
        {!isUser && !chartData && (
          <button
            onClick={onShowChart}
            className="mt-2 flex items-center gap-1.5 rounded-xl border border-indigo-300 bg-white/50 px-3 py-1.5 text-xs text-indigo-600 hover:bg-indigo-100 transition"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
            Show Chart
          </button>
        )}
      </div>

      {isUser && (
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-indigo-300 text-indigo-900 text-xs font-bold ml-2 mt-1">
          U
        </div>
      )}
    </div>
  );
}
