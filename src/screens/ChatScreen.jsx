import { useEffect, useRef, useState } from 'react';
import { Send, ShieldCheck } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Card } from '../components/ui/Card';
import { SoftKeyboard } from '../components/ui/SoftKeyboard';

const QUICK_TOPICS = [
  'The Financial Freedom is Within Your Reach Program',
  'Watch our Free Webinar',
  'Schedule a Zoom Call',
];

// Chat tab: two-way messaging with Admin (Howard Dekkers), bottom-anchored composer, and soft keyboard.
export function ChatScreen({ messages, userName, onSendMessage, onRequireAuth }) {
  const { isDesktopFrame } = useMediaQuery();
  const [draft, setDraft] = useState('');
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, keyboardOpen]);

  const sendCurrentDraft = () => {
    if (onRequireAuth && !onRequireAuth('form')) return;
    if (!draft.trim()) return;
    onSendMessage(draft);
    setDraft('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendCurrentDraft();
  };

  const handleInputActivate = () => {
    if (onRequireAuth && !onRequireAuth('form')) {
      inputRef.current?.blur();
      return;
    }
    setKeyboardOpen(true);
  };

  const handleTopicClick = (topic) => {
    if (onRequireAuth && !onRequireAuth('form')) return;
    onSendMessage(topic);
  };

  return (
    <div className="animate-screen-in h-full flex flex-col max-w-3xl mx-auto">
      {/* Admin header card */}
      <div className="shrink-0 px-4 pt-3">
        <Card padding="px-4 py-3" className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-ink truncate">
              {`${siteData.brand.name} · Admin`}
            </p>
            <p className="text-xs text-ink-muted truncate">{siteData.contact.email}</p>
          </div>
        </Card>
      </div>

      {/* Scrollable conversation thread */}
      <section
        aria-label="Admin chat messages"
        aria-live="polite"
        onClick={() => keyboardOpen && setKeyboardOpen(false)}
        className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 py-3 space-y-3"
      >
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-card px-4 py-3 shadow-card space-y-1 ${
                  isUser
                    ? 'rounded-br-md bg-primary text-on-primary'
                    : 'rounded-bl-md bg-surface border border-border text-ink'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wide ${
                      isUser ? 'text-on-primary/75' : 'text-primary'
                    }`}
                  >
                    {isUser ? userName : 'Admin'}
                  </span>
                  {msg.time && (
                    <span
                      className={`text-[10px] ${
                        isUser ? 'text-on-primary/70' : 'text-ink-muted'
                      }`}
                    >
                      {msg.time}
                    </span>
                  )}
                </div>

                {msg.meta && (
                  <p className="text-[11px] text-on-primary/85">{msg.meta}</p>
                )}

                <p className="text-sm leading-relaxed">{msg.text}</p>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </section>

      {/* Bottom-docked quick topics + message composer + optional desktop-frame keyboard */}
      <div className="shrink-0 space-y-2 pt-1">
        <div className="flex gap-2 overflow-x-auto no-scrollbar px-4" aria-label="Quick topics">
          {QUICK_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => handleTopicClick(topic)}
              className="shrink-0 min-h-[40px] px-3.5 py-2 rounded-full bg-surface border border-border text-xs font-medium text-primary hover:bg-surface-muted transition-colors"
            >
              {topic}
            </button>
          ))}
        </div>

        <div className="px-4 pb-3">
          <Card padding="p-2">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                inputMode="none"
                readOnly={!isDesktopFrame}
                enterKeyHint="send"
                autoComplete="off"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onFocus={handleInputActivate}
                onClick={handleInputActivate}
                placeholder="Message Admin..."
                aria-label="Message Admin"
                className="flex-1 min-w-0 min-h-[44px] rounded-full bg-transparent px-3.5 text-sm text-ink placeholder:text-ink-muted cursor-text"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                aria-label="Send message"
                className="min-w-[44px] min-h-[44px] rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-dark disabled:opacity-45 transition-colors shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </Card>
        </div>

        {keyboardOpen && (
          <SoftKeyboard
            onKey={(ch) => setDraft((prev) => prev + ch)}
            onBackspace={() => setDraft((prev) => prev.slice(0, -1))}
            onSend={sendCurrentDraft}
            onClose={() => {
              setKeyboardOpen(false);
              inputRef.current?.blur();
            }}
          />
        )}
      </div>
    </div>
  );
}
