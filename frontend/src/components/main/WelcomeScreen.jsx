import { useAuth } from '../../context/AuthContext';

export default function WelcomeScreen() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] ?? 'there';

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6">

      {/* robot + chat bubbles */}
      <div className="relative flex flex-col items-center">
        {/* top bubble */}
        <div className="mb-3 self-end rounded-2xl rounded-br-sm bg-indigo-500 px-4 py-2 text-xs text-white shadow-md">
          Ask me anything! ✨
        </div>

        {/* robot */}
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/50 shadow-lg text-5xl select-none">
          🤖
        </div>

        {/* bottom bubble */}
        <div className="mt-3 self-start rounded-2xl rounded-bl-sm bg-white/70 px-4 py-2 text-xs text-gray-700 shadow-md">
          Hey there! Need a boost? 💬
        </div>
      </div>

      {/* greeting */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-indigo-900">
          Hi {firstName},{' '}
          <span className="text-indigo-600">Ready to Achieve Great Things?</span>
        </h1>
        <p className="mt-2 text-sm text-indigo-600/70 max-w-sm mx-auto">
          Ask me anything about economics — I'll explain it simply and clearly.
        </p>
      </div>

    </div>
  );
}
