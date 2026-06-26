import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { AI_CHAT_RESPONSES } from '../utils/aiEngine';

const QUICK_QUESTIONS = [
  'Best fuel tips?',
  'How to avoid tolls?',
  'Best time to travel?',
  'Safety checklist?',
];

function getBotReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes('hello') || m.includes('hi') || m.includes('hey')) return AI_CHAT_RESPONSES.greet;
  if (m.includes('fuel') || m.includes('petrol') || m.includes('mileage')) return AI_CHAT_RESPONSES.fuel;
  if (m.includes('route') || m.includes('plan') || m.includes('path')) return AI_CHAT_RESPONSES.route;
  if (m.includes('toll') || m.includes('avoid')) return AI_CHAT_RESPONSES.toll;
  if (m.includes('time') || m.includes('when') || m.includes('departure')) return AI_CHAT_RESPONSES.time;
  if (m.includes('safe') || m.includes('tips') || m.includes('check')) return AI_CHAT_RESPONSES.safety;
  return AI_CHAT_RESPONSES.default;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: AI_CHAT_RESPONSES.greet, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), from: 'user', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(p => [...p, userMsg]);
    setInput('');
    setTyping(true);
    await new Promise(res => setTimeout(res, 800 + Math.random() * 600));
    setTyping(false);
    const botMsg = { id: Date.now() + 1, from: 'bot', text: getBotReply(text), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(p => [...p, botMsg]);
  };

  return (
    <div className="chat-widget">
      <AnimatePresence>
        {open && (
          <motion.div className="glass-card chat-window"
            initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }} transition={{ type: 'spring', duration: 0.4 }}>
            
            {/* Header */}
            <div style={{
              padding: '16px 20px', background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bot size={20} color="white" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: 'white', fontSize: '0.9rem' }}>AI Route Assistant</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ADE80', display: 'inline-block' }} />
                    <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem' }}>Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '8px', padding: '6px', cursor: 'pointer', color: 'white' }}>
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div style={{ padding: '16px', maxHeight: '300px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {messages.map(msg => (
                <div key={msg.id} style={{ display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start', gap: '8px' }}>
                  {msg.from === 'bot' && (
                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'linear-gradient(135deg, #2563EB, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Bot size={14} color="white" />
                    </div>
                  )}
                  <div style={{
                    maxWidth: '75%', padding: '10px 14px', borderRadius: msg.from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                    background: msg.from === 'user' ? 'linear-gradient(135deg, #2563EB, #06B6D4)' : 'var(--card-bg)',
                    color: msg.from === 'user' ? 'white' : 'var(--text)',
                    fontSize: '0.83rem', lineHeight: '1.5', border: '1px solid var(--card-border)'
                  }}>
                    {msg.text}
                    <div style={{ fontSize: '0.7rem', opacity: 0.6, marginTop: '4px', textAlign: 'right' }}>{msg.time}</div>
                  </div>
                  {msg.from === 'user' && (
                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <User size={14} color="#2563EB" />
                    </div>
                  )}
                </div>
              ))}
              {typing && (
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'linear-gradient(135deg, #2563EB, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Bot size={14} color="white" />
                  </div>
                  <div style={{ display: 'flex', gap: '4px', padding: '10px 14px', borderRadius: '14px 14px 14px 4px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                    {[0,1,2].map(i => <div key={i} className="loading-dot" style={{ animationDelay: `${i * 0.2}s` }} />)}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick questions */}
            <div style={{ padding: '0 16px 8px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {QUICK_QUESTIONS.map(q => (
                <button key={q} onClick={() => sendMessage(q)} style={{
                  padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 500,
                  border: '1px solid rgba(37,99,235,0.3)', background: 'rgba(37,99,235,0.06)',
                  color: '#2563EB', cursor: 'pointer', transition: 'all 0.2s'
                }}>
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div style={{ padding: '12px 16px', borderTop: '1px solid var(--card-border)', display: 'flex', gap: '8px' }}>
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                placeholder="Ask me anything..." className="input-field"
                style={{ flex: 1, padding: '10px 14px', fontSize: '0.85rem' }} />
              <button onClick={() => sendMessage(input)} style={{
                width: '40px', height: '40px', borderRadius: '10px', flexShrink: 0,
                background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
                border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Send size={16} color="white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(p => !p)}
        className="pulse-glow"
        style={{
          width: '58px', height: '58px', borderRadius: '18px',
          background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
          border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 25px rgba(37,99,235,0.4)'
        }}>
        {open ? <X size={24} color="white" /> : <MessageCircle size={24} color="white" />}
      </motion.button>
    </div>
  );
}
