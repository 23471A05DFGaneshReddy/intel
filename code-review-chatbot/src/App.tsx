import React, { useState, useRef, useEffect } from 'react';
import { Send, Shield, Zap, MessageSquare, Terminal } from 'lucide-react';
import './App.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
  isCode?: boolean;
}

const CodeReviewAgent: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your Code Review Agent. Paste your code here for a fast, accurate review based on best practices.",
      sender: 'agent',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isReviewing, setIsReviewing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const compressContext = (code: string) => {
    // Simulated compression logic: Removing comments, extra whitespace, and identifying key structures
    const lines = code.split('\n');
    const compressed = lines
      .map(line => line.trim())
      .filter(line => line.length > 0 && !line.startsWith('//') && !line.startsWith('/*'))
      .join(' ');
    return compressed.length > 100 ? compressed.substring(0, 100) + '...' : compressed;
  };

  const performReview = async (code: string) => {
    setIsReviewing(true);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    const compressed = compressContext(code);
    
    const feedback = [
      "✅ Context compressed successfully.",
      `🔍 Analyzed structure: ${compressed}`,
      "💡 Best Practice Suggestion: Consider using descriptive variable names and modularizing this logic.",
      "🚀 Performance: Complexity looks optimal, but ensure proper error handling is in place.",
      "🛡️ Security: No immediate vulnerabilities detected."
    ].join('\n\n');

    const agentMessage: Message = {
      id: Date.now().toString(),
      text: feedback,
      sender: 'agent',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, agentMessage]);
    setIsReviewing(false);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
      isCode: input.includes('function') || input.includes('class') || input.includes('{'),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    if (userMessage.isCode) {
      performReview(input);
    } else {
      // General chat response
      setTimeout(() => {
        const agentMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: "I noticed you didn't provide code. Feel free to paste a code snippet for an automated review!",
          sender: 'agent',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, agentMessage]);
      }, 1000);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">
          <Shield className="icon" />
          <h1>Code Review Agent</h1>
        </div>
        <div className="stats">
          <div className="stat-item">
            <Zap className="icon-small" />
            <span>Fast Feedback</span>
          </div>
          <div className="stat-item">
            <Terminal className="icon-small" />
            <span>High Accuracy</span>
          </div>
        </div>
      </header>

      <main className="chat-area">
        <div className="messages-container">
          {messages.map((msg) => (
            <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
              <div className="message-bubble">
                {msg.isCode ? (
                  <div className="code-block">
                    <pre><code>{msg.text}</code></pre>
                  </div>
                ) : (
                  <p className="message-text">{msg.text}</p>
                )}
                <span className="timestamp">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          {isReviewing && (
            <div className="message-wrapper agent">
              <div className="message-bubble typing">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="footer">
        <div className="input-container">
          <MessageSquare className="input-icon" />
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste code or ask a question..."
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <button className="send-button" onClick={handleSend} disabled={!input.trim()}>
            <Send size={20} />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default CodeReviewAgent;
