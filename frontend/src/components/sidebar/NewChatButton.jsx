export default function NewChatButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-center gap-2 rounded-xl border-2 border-indigo-400 bg-indigo-200/40 px-4 py-3 text-sm font-semibold text-indigo-900 hover:bg-indigo-300/50 transition"
    >
      <span className="text-lg leading-none">+</span> New Chat
    </button>
  );
}
