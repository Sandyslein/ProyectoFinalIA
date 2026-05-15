import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import api from '../services/api';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hola, soy el **Asistente Académico IA**. Sube documentos y haz preguntas sobre ellos.\n\n¿En qué puedo ayudarte?',
    },
  ]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [sources, setSources] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() || loading) return;

    const userMsg = { role: 'user', content: question };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion('');
    setLoading(true);

    try {
      const { data } = await api.post('/chat/ask', { question: userMsg.content });
      setSources(data.sources || []);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.answer,
          sources: data.sources || [],
        },
      ]);
    } catch (err) {
      setSources([]);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Error al procesar la consulta. Verifica que el servidor esté funcionando.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const hasMessages = messages.length > 1 || (messages.length === 1 && messages[0].role !== 'assistant');

  return (
    <div className="chat-layout">
      <div className="chat-messages-area">
        {!hasMessages && (
          <div className="chat-welcome">
            <h2>ScholarAI Research Assistant</h2>
            <p>Ask complex questions about your documents, search the global vector database, or generate new academic insights.</p>
          </div>
        )}

        <div className="chat-messages-scroll">
          {messages.map((msg, i) => (
            msg.role === 'user' ? (
              <div key={i} className="chat-msg-user">
                <div className="chat-msg-user-bubble">{msg.content}</div>
              </div>
            ) : (
              <div key={i} className="chat-msg-ai">
                <div className="chat-msg-ai-avatar">
                  <span className="material-symbols-outlined">auto_awesome</span>
                </div>
                <div className="chat-msg-ai-content">
                  <div className="chat-msg-ai-badges">
                    <span className="chat-badge-agent">Agente IA</span>
                    <span className="chat-badge-rag">RAG</span>
                  </div>
                  <div className="chat-msg-ai-bubble">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              </div>
            )
          ))}

          {loading && (
            <div className="chat-msg-ai">
              <div className="chat-msg-ai-avatar">
                <span className="material-symbols-outlined">auto_awesome</span>
              </div>
              <div className="chat-msg-ai-content" style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: '16px 0' }}>
                <div className="chat-spinner" />
                <span className="chat-loading-text">Consultando RAG...</span>
                <div className="chat-loading-dots">
                  <span /><span /><span />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <div className="chat-input-box">
            <button className="chat-input-btn">
              <span className="material-symbols-outlined">attach_file</span>
            </button>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(e); } }}
              placeholder="Pregunta algo sobre tus documentos o la base de conocimientos..."
              rows={1}
              disabled={loading}
            />
            <div className="chat-input-actions">
              <button className="chat-input-btn" title="Usar MCP Tools">
                <span className="material-symbols-outlined">api</span>
              </button>
              <button className="chat-send-btn" onClick={handleSubmit} disabled={loading || !question.trim()}>
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
          <p className="chat-disclaimer">ScholarAI puede cometer errores. Verifica la información importante.</p>
        </div>
      </div>

      <aside className="chat-sources-sidebar">
        <div className="chat-sources-header">
          <h3>Fuentes y Fragmentos</h3>
          <span className="chat-sources-count">{sources.length} Resultados</span>
        </div>
        <div className="chat-sources-list">
          {sources.length === 0 ? (
            <p className="chat-sources-empty">Los fragmentos de documentos relevantes aparecerán aquí cuando realices una consulta.</p>
          ) : (
            sources.map((src, i) => (
              <div key={i} className="chat-source-card">
                <div className="chat-source-top">
                  <span className="chat-source-score">SIMILARITY: {(src.score * 100).toFixed(0)}%</span>
                  <span className="material-symbols-outlined">open_in_new</span>
                </div>
                <h4 className="chat-source-title">{src.document}</h4>
                <p className="chat-source-text">{src.fragment?.substring(0, 200)}</p>
                <div className="chat-source-tags">
                  <span>#{src.document?.split('.')?.pop()?.toUpperCase() || 'DOC'}</span>
                </div>
              </div>
            ))
          )}
          {sources.length > 0 && (
            <div className="chat-sources-more">
              <button>Ver todos los fragmentos</button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
