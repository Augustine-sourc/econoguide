export default function ErrorBanner({ message, onDismiss }) {
  if (!message) return null;
  return (
    <div className="mx-6 mb-2 flex items-center justify-between rounded-xl bg-red-100 border border-red-200 px-4 py-3 text-sm text-red-700">
      <span>{message}</span>
      <button onClick={onDismiss} className="ml-4 text-red-400 hover:text-red-600 transition font-bold">✕</button>
    </div>
  );
}
