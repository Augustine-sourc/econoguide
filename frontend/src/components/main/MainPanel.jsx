import TopBar from './TopBar';
import WelcomeScreen from './WelcomeScreen';
import ChatWindow from './ChatWindow';
import ChatInput from './ChatInput';
import ErrorBanner from './ErrorBanner';
import QuickActionChips from './QuickActionChips';

export default function MainPanel({ messages, loading, error, onSend, onDismissError, onVoiceMode, onShowChart, onBillUpload }) {
  const hasMessages = messages.length > 0;

  return (
    <main className="flex flex-1 flex-col rounded-3xl m-3 bg-[#bcc5e8] overflow-hidden">
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar />
        <div className="flex flex-1 flex-col overflow-hidden">
          {hasMessages
            ? <ChatWindow messages={messages} loading={loading} onShowChart={onShowChart} />
            : <WelcomeScreen />
          }
        </div>
        <ErrorBanner message={error} onDismiss={onDismissError} />
        <QuickActionChips onSelect={onSend} />
        <ChatInput onSend={onSend} disabled={loading} onVoiceMode={onVoiceMode} onBillUpload={onBillUpload} />
      </div>
    </main>
  );
}
