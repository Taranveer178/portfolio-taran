import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

const CHAT_API_URL = 'https://taran-rag-backend.staranveer178.workers.dev';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 0,
      sender: 'bot',
      text: "hello!,I'm Taran's AI assistant. What's your name before we get started?",
    },
  ]);
  const nextMessageId = useRef(1);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const message = input.trim();
    if (!message) return;

    const userMessageId = nextMessageId.current++;
    const replyMessageId = nextMessageId.current++;
    setMessages((current) => [
      ...current,
      { id: userMessageId, sender: 'user', text: message },
      { id: replyMessageId, sender: 'bot', status: 'pending', text: '' },
    ]);
    setInput('');

    try {
      const response = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.error || `Chat request failed (${response.status}).`);
      }

      const reply = [data?.reply, data?.answer, data?.response].find(
        (value) => typeof value === 'string' && value.trim(),
      );
      if (!reply) {
        throw new Error('The chat service returned no response.');
      }

      setMessages((current) =>
        current.map((item) =>
          item.id === replyMessageId
            ? { ...item, status: 'complete', text: reply }
            : item,
        ),
      );
    } catch (error) {
      console.error('Chatbot request failed:', error);
      setMessages((current) =>
        current.map((item) =>
          item.id === replyMessageId
            ? {
                ...item,
                status: 'error',
                text: 'Unable to connect right now. Please try again.',
              }
            : item,
        ),
      );
    }
  };

  const closeChat = () => {
    setIsOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <section
        id="taran-chat-window"
        role="dialog"
        aria-labelledby="taran-chat-title"
        className={`${isOpen ? 'flex' : 'hidden'} chat-window w-96 max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl`}
      >
        <header className="flex items-center justify-between bg-brand-dark px-4 py-3.5 text-white">
          <div>
            <h2 id="taran-chat-title" className="text-sm font-bold">
              Taran&apos;s AI Assistant
            </h2>
            <p className="mt-0.5 text-xs text-zinc-300">
              Ask about skills, projects, and experience
            </p>
          </div>
          <button
            type="button"
            onClick={closeChat}
            aria-label="Close chat"
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div
          className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-zinc-50 p-4"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.status === 'pending' ? (
                <div
                  className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-brand-muted"
                  role="status"
                >
                  <span>Typing</span>
                  <span aria-hidden="true" className="flex items-center gap-1">
                    <span className="chat-typing-dot" />
                    <span className="chat-typing-dot" />
                    <span className="chat-typing-dot" />
                  </span>
                </div>
              ) : (
                <p
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.sender === 'user'
                      ? 'rounded-br-md bg-brand-red text-white'
                      : 'rounded-bl-md border border-zinc-200 bg-white text-brand-dark'
                  }`}
                >
                  {message.text}
                </p>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-zinc-200 bg-white p-3"
        >
          <label htmlFor="taran-chat-input" className="sr-only">
            Type your message
          </label>
          <input
            ref={inputRef}
            id="taran-chat-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask me something..."
            autoComplete="off"
            maxLength={2000}
            className="h-11 min-w-0 flex-1 rounded-full border border-zinc-200 bg-brand-surface px-4 text-sm text-brand-dark outline-none transition-colors placeholder:text-zinc-400 focus:border-brand-red focus:bg-white"
          />
          <button
            type="submit"
            aria-label="Send message"
            disabled={!input.trim()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-red text-white transition-colors hover:bg-brand-redHover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </section>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open Taran's AI Assistant"
        aria-expanded={isOpen}
        aria-controls="taran-chat-window"
        className={`${isOpen ? 'hidden' : 'relative flex'} h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white shadow-lg shadow-brand-red/25 transition duration-200 hover:-translate-y-0.5 hover:bg-brand-redHover hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red`}
      >
        <MessageCircle className="h-6 w-6" />
        <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-brand-surface bg-emerald-500" />
      </button>
    </div>
  );
};

export default Chatbot;
