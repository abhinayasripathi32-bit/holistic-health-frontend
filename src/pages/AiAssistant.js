import React, { useState, useRef, useEffect } from 'react';

const quickQuestions = [
  'How much water should I drink daily?',
  'What are tips for better sleep?',
  'How do I calculate my BMI?',
  'Best foods for weight loss?',
  'How many steps per day is healthy?',
  'Tips to boost energy levels?',
  'What workouts burn the most calories?',
  'How to reduce stress and anxiety?',
];

export default function AiAssistant({ user }) {
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text:
        "Hello " +
        (user?.fullName || user?.username) +
        "! 👋 I'm your AI Health Assistant.\n\nAsk me anything about fitness, nutrition, sleep, hydration, stress, or general wellness. I'm here to help!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const question = text || input.trim();
    if (!question) return;

    setMessages((prev) => [...prev, { role: 'user', text: question }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch(
        'https://holistic-health-backend.onrender.com/api/ai/chat',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: question }),
        }
      );

      if (!res.ok) throw new Error('Server error');

      const data = await res.json();
      const reply =
        data.reply ||
        'Sorry, I could not generate a response. Please try again.';
      setMessages((prev) => [...prev, { role: 'bot', text: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text:
            '⚠️ Unable to connect to server. Please try again in a few seconds.',
        },
      ]);
    }

    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>🤖 AI Health Assistant</h1>
          <p>Your personal wellness advisor</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div
          style={{
            fontSize: '0.85rem',
            color: 'var(--text-mid)',
            fontWeight: 600,
            marginBottom: 10,
          }}
        >
          💡 Quick Questions — click to ask instantly
        </div>
        <div className="quick-btns">
          {quickQuestions.map((q) => (
            <button
              key={q}
              className="quick-btn"
              onClick={() => sendMessage(q)}
              disabled={loading}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="chat-container">
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={'chat-msg ' + m.role}>
                {m.role === 'bot' && (
                  <span
                    style={{
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      opacity: 0.75,
                      display: 'block',
                      marginBottom: 6,
                    }}
                  >
                    🤖 Health AI
                  </span>
                )}
                <div
                  style={{
                    whiteSpace: 'pre-wrap',
                    fontSize: '0.875rem',
                    lineHeight: 1.6,
                  }}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="chat-msg bot">
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    opacity: 0.75,
                    display: 'block',
                    marginBottom: 6,
                  }}
                >
                  🤖 Health AI
                </span>
                <span style={{ color: 'var(--text-light)' }}>
                  ⏳ Thinking...
                </span>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="chat-input-bar">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask me about health, fitness, nutrition, sleep..."
              disabled={loading}
            />
            <button
              className="btn btn-primary"
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
            >
              {loading ? '⏳' : '➤ Send'}
            </button>
          </div>
        </div>

        <div
          style={{
            marginTop: 12,
            padding: '10px 14px',
            background: 'var(--accent)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.78rem',
            color: 'var(--text-light)',
          }}
        >
          ⚕️ <strong>Disclaimer:</strong> This AI provides general wellness
          information only. Always consult a qualified healthcare professional
          for medical advice.
        </div>
      </div>
    </div>
  );
}