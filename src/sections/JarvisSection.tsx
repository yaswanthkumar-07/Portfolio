import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import {
  JARVIS_SUGGESTIONS,
  JarvisReply,
  queryJarvis,
} from '../utilities/jarvisEngine';
import { useOrbitStore } from '../stores/orbitStore';

interface ChatMessage {
  id: string;
  sender: 'user' | 'jarvis';
  text: string;
  reply?: JarvisReply;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'jarvis',
  text: 'Local knowledge index online. Ask me about Yaswanth’s projects, technical stack, Adhoc internships, education, or how recruiters can reach him.',
};

export const JarvisSection: React.FC = () => {
  const navigateToPath = useOrbitStore((s) => s.navigateToPath);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, thinking]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speak = (text: string) => {
    if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.02;
    utter.pitch = 0.96;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  const sendQuery = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setThinking(true);

    window.setTimeout(() => {
      const reply = queryJarvis(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: `j-${Date.now()}`, sender: 'jarvis', text: reply.text, reply },
      ]);
      setThinking(false);
      speak(reply.text);
    }, 320);
  };

  const toggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  };

  return (
    <section aria-label="JARVIS portfolio assistant">
      <SectionHeader
        code="04"
        eyebrow="Deterministic Local Knowledge Engine"
        title="JARVIS Assistant."
        subtitle="Fast, privacy-safe portfolio intelligence powered by local intent matching over verified data — no external LLM API or keys required."
      />

      <div className="yk-panel-gold flex flex-col overflow-hidden">
        {/* Console Status Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-[#C5A059]/25 bg-[#340307]/75">
          <div className="flex items-center gap-3">
            {/* Reactive Waveform */}
            <div className="flex items-center gap-1 h-4" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className={`w-[2.5px] bg-[#DFC182] ${
                    thinking || speaking ? 'yk-wave-bar' : 'opacity-45'
                  }`}
                  style={{
                    height: thinking || speaking ? '100%' : `${35 + (i % 3) * 18}%`,
                    animationDelay: `${i * 110}ms`,
                  }}
                />
              ))}
            </div>
            <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#DFC182] uppercase">
              {thinking ? 'Indexing...' : speaking ? 'Speaking' : 'Local Engine Ready'}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleVoice}
            aria-pressed={voiceEnabled}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#FFF0DC]/18 text-[10px] font-mono-tech tracking-[0.14em] uppercase text-[#FFF0DC]/80 hover:border-[#C5A059] hover:text-[#DFC182]"
          >
            {voiceEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#DFC182]" /> : <VolumeX className="w-3.5 h-3.5" />}
            Voice {voiceEnabled ? 'On' : 'Off'}
          </button>
        </div>

        {/* Message Stream */}
        <div className="h-[360px] sm:h-[400px] overflow-y-auto yk-scroll p-5 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C5A059] uppercase mb-1">
                {msg.sender === 'user' ? 'Visitor' : 'JARVIS // LOCAL'}
              </span>
              <div
                className={`max-w-[90%] sm:max-w-[82%] px-4 py-3 text-sm leading-relaxed border ${
                  msg.sender === 'user'
                    ? 'border-[#C5A059]/45 bg-[#921019]/55 text-[#FFF0DC]'
                    : 'border-[#FFF0DC]/14 bg-[#340307]/65 text-[#FFF0DC]/88'
                }`}
              >
                <p>{msg.text}</p>
                {msg.reply && (msg.reply.action || msg.reply.secondaryAction) && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {msg.reply.action && (
                      <button
                        type="button"
                        onClick={() => navigateToPath(msg.reply!.action!.path)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#C5A059] bg-[#C5A059]/14 text-[#DFC182] hover:bg-[#C5A059] hover:text-[#340307] font-mono-tech text-[11px] transition-colors"
                      >
                        {msg.reply.action.label}
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                    {msg.reply.secondaryAction?.externalUrl && (
                      <a
                        href={msg.reply.secondaryAction.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#FFF0DC]/22 text-[#FFF0DC]/85 hover:border-[#DFC182] font-mono-tech text-[11px] transition-colors"
                      >
                        {msg.reply.secondaryAction.label}
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
          {thinking && (
            <div className="font-mono-tech text-xs text-[#C5A059] tracking-[0.14em]">
              Processing local index...
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Suggested Queries */}
        <div className="px-5 py-3 border-t border-[#FFF0DC]/10 bg-[#340307]/45">
          <div className="flex flex-wrap gap-2">
            {JARVIS_SUGGESTIONS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendQuery(chip)}
                className="px-2.5 py-1 border border-[#FFF0DC]/16 text-[11px] text-[#FFF0DC]/76 hover:border-[#C5A059] hover:text-[#DFC182] bg-[#43050A]/60 transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuery(input);
          }}
          className="flex items-center gap-2 p-3 border-t border-[#C5A059]/25 bg-[#340307]/80"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Presentia, Trendora, stack, internships, or contact..."
            aria-label="Ask JARVIS a question"
            className="flex-1 bg-transparent px-2 py-2 text-sm text-[#FFF0DC] placeholder-[#FFF0DC]/42 outline-none"
          />
          <button type="submit" className="yk-btn-primary py-2.5 px-4">
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Query</span>
          </button>
        </form>
      </div>
    </section>
  );
};
