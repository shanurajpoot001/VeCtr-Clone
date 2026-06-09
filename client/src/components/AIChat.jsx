import { useState, useRef, useEffect } from 'react';

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi! I\'m Vectr AI. Ask me about staffing, industries, compliance, or how to request crews.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Sorry, I could not connect. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-vectr-accent text-white rounded-full shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center text-xl"
        aria-label="Open AI chat"
      >
        {open ? '✕' : 'AI'}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
          <div className="bg-vectr-navy text-white px-4 py-3">
            <p className="font-semibold text-sm">Vectr AI Assistant</p>
            <p className="text-xs text-white/60">Powered by AI · Staffing expert</p>
          </div>

          <div className="flex-1 h-72 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-8 bg-vectr-accent text-white rounded-2xl rounded-br-sm px-3 py-2'
                    : 'mr-8 bg-gray-100 text-gray-800 rounded-2xl rounded-bl-sm px-3 py-2'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="mr-8 bg-gray-100 rounded-2xl px-3 py-2 text-sm text-gray-500">
                Thinking...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={sendMessage} className="border-t border-gray-200 p-3 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about staffing..."
              className="flex-1 text-sm border border-gray-200 rounded-full px-4 py-2 outline-none focus:border-vectr-accent"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-vectr-accent text-white rounded-full px-4 py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
