import { useState } from 'react';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Sidebar from './components/sidebar/Sidebar';
import MainPanel from './components/main/MainPanel';
import VoiceModeModal from './components/main/VoiceModeModal';
import AllChatsModal from './components/sidebar/AllChatsModal';
import BudgetCalculator from './components/tools/BudgetCalculator';
import BillAnalyzer from './components/tools/BillAnalyzer';
import { explainQuestion, getSessionMessages, analyzeBill } from './services/api';

export default function App() {
  const { user } = useAuth();
  const [authPage, setAuthPage] = useState('login');

  if (!user) {
    return authPage === 'login'
      ? <LoginPage onGoToSignup={() => setAuthPage('signup')} />
      : <SignupPage onGoToLogin={() => setAuthPage('login')} />;
  }
  const [recentChats, setRecentChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [allChatsOpen, setAllChatsOpen] = useState(false);
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [billOpen, setBillOpen] = useState(false);

  function handleNewChat() {
    setActiveChatId(null);
    setSessionId(null);
    setMessages([]);
    setError(null);
  }

  async function handleSend(question) {
    setError(null);
    setMessages((prev) => [...prev, { role: 'user', content: question }]);
    setLoading(true);

    try {
      const data = await explainQuestion({ question, sessionId });

      // on first message, save the session and add to recent chats
      if (!sessionId) {
        setSessionId(data.sessionId);
        setActiveChatId(data.sessionId);
        setRecentChats((prev) => [
          { id: data.sessionId, label: question },
          ...prev,
        ]);
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.message }]);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSelectChat(id) {
    if (id === activeChatId) return;
    setActiveChatId(id);
    setSessionId(id);
    setMessages([]);
    try {
      const msgs = await getSessionMessages(id);
      setMessages(msgs);
    } catch (err) {
      setError('Could not load chat history.');
    }
  }

  async function handleSelectFromAllChats(session) {
    await handleSelectChat(session.sessionId);
    setRecentChats((prev) => {
      const exists = prev.find((c) => c.id === session.sessionId);
      if (exists) return prev;
      return [{ id: session.sessionId, label: session.label }, ...prev];
    });
  }

  async function handleBillUpload(file) {
    setMessages((prev) => [...prev, { role: 'user', content: `📎 Uploaded bill: ${file.name}` }]);
    setLoading(true);
    try {
      const analysis = await analyzeBill(file);
      setMessages((prev) => [...prev, { role: 'assistant', content: analysis }]);
    } catch (err) {
      setError('Could not analyze the bill. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleShowChart() {
    handleSend('Show me a chart for what you just explained');
  }

  function handleVoiceMessage(msg) {
    setMessages((prev) => [...prev, msg]);
    if (msg.role === 'user' && !activeChatId) {
      setRecentChats((prev) => [{ id: sessionId || 'voice', label: msg.content }, ...prev]);
    }
  }

  function handleVoiceSessionUpdate(newSessionId) {
    setSessionId(newSessionId);
    setActiveChatId(newSessionId);
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#c8d0ea]">
      <Sidebar
        recentChats={recentChats}
        activeChatId={activeChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onViewAll={() => setAllChatsOpen(true)}
        onBudgetOpen={() => setBudgetOpen(true)}
        onBillOpen={() => setBillOpen(true)}
      />
      <MainPanel
        messages={messages}
        loading={loading}
        error={error}
        onSend={handleSend}
        onDismissError={() => setError(null)}
        onVoiceMode={() => setVoiceOpen(true)}
        onShowChart={handleShowChart}
        onBillUpload={handleBillUpload}
      />
      {budgetOpen && <BudgetCalculator onClose={() => setBudgetOpen(false)} />}
      {billOpen && (
        <BillAnalyzer
          onClose={() => setBillOpen(false)}
          onAnalysisComplete={(filename, analysis) => {
            setMessages((prev) => [
              ...prev,
              { role: 'user', content: `📎 Uploaded bill: ${filename}` },
              { role: 'assistant', content: analysis },
            ]);
          }}
        />
      )}}
      {allChatsOpen && (
        <AllChatsModal
          onSelect={handleSelectFromAllChats}
          onClose={() => setAllChatsOpen(false)}
        />
      )}
      {voiceOpen && (
        <VoiceModeModal
          sessionId={sessionId}
          onClose={() => setVoiceOpen(false)}
          onNewMessage={handleVoiceMessage}
          onSessionUpdate={handleVoiceSessionUpdate}
        />
      )}
    </div>
  );
}
