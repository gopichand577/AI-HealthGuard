import React, { useState } from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Bot, Send, User, BookOpen, ShieldAlert } from 'lucide-react';

export const AssistantPage = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello! I am the AI HealthGuard Medical Knowledge Assistant. Ask me any general healthcare or medical concept query grounded in verified clinical references.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: input },
      { role: 'assistant', text: 'RAG context retrieval pipeline will search FAISS vector index and generate verified response in Phase 6.' }
    ]);
    setInput('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="RAG-Based Healthcare Assistant"
        description="Conversational medical agent backed by vector embeddings and medical document retrieval (Owned by Meghana)."
      />

      <Card className="h-[600px] flex flex-col justify-between p-0 overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 bg-slate-900 border-b border-slate-700/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400 border border-teal-500/20">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-100">AI Medical Knowledge Assistant</h3>
              <p className="text-xs text-teal-400">FAISS RAG Vector Store Active</p>
            </div>
          </div>
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" /> Evidence-Grounded
          </span>
        </div>

        {/* Message Area */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-950/40">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex gap-3 max-w-2xl ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-teal-600 text-slate-950'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-slate-800 border border-slate-700/60 text-slate-200 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 bg-slate-900 border-t border-slate-700/60 flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a health question (e.g., What are standard HbA1c target levels?)..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-teal-500"
          />
          <Button type="submit" icon={Send}>Send</Button>
        </form>
      </Card>
    </div>
  );
};

export default AssistantPage;
