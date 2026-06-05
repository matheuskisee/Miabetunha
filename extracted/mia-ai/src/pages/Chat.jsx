import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useChat } from '../context/ChatContext'
import MiaLogo from '../components/MiaLogo'
import MessageBubble from '../components/MessageBubble'
import styles from './Chat.module.css'

const SUGGESTIONS = [
  { icon: '🌿', text: 'Fale sobre a Amazônia' },
  { icon: '✍️', text: 'Me ajude a escrever algo' },
  { icon: '🧠', text: 'Explique um conceito complexo' },
  { icon: '💡', text: 'Dê ideias criativas' },
]

export default function Chat() {
  const nav = useNavigate()
  const { user, logout } = useAuth()
  const { conversations, activeConv, activeId, setActiveId, loading, newConversation, deleteConversation, sendMessage } = useChat()
  const [input, setInput] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeConv?.messages, loading])

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 180) + 'px'
    }
  }, [input])

  const send = async (text) => {
    const msg = (text || input).trim()
    if (!msg || loading) return
    setInput('')
    await sendMessage(msg)
  }

  const keyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  const handleLogout = () => {
    logout()
    nav('/login')
  }

  const formatDate = (ts) => {
    const d = new Date(ts)
    const now = new Date()
    const diff = now - d
    if (diff < 86400000) return 'Hoje'
    if (diff < 172800000) return 'Ontem'
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
  }

  return (
    <div className={styles.app}>
      {/* SIDEBAR */}
      <aside className={`${styles.sidebar} ${!sidebarOpen ? styles.sidebarClosed : ''}`}>
        <div className={styles.sidebarTop}>
          <div className={styles.sidebarLogo} onClick={() => nav('/')}>
            <MiaLogo size={22} textSize="1.1rem" />
          </div>
          <button className={styles.newChat} onClick={newConversation}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Nova conversa
          </button>
        </div>

        <div className={styles.convList}>
          {conversations.length === 0 && (
            <p className={styles.emptyConvs}>Nenhuma conversa ainda</p>
          )}
          {conversations.map((c) => (
            <div
              key={c.id}
              className={`${styles.convItem} ${c.id === activeId ? styles.convActive : ''}`}
              onClick={() => setActiveId(c.id)}
            >
              <span className={styles.convTitle}>{c.title}</span>
              {deleteConfirm === c.id ? (
                <div className={styles.deleteConfirm}>
                  <button onClick={(e) => { e.stopPropagation(); deleteConversation(c.id); setDeleteConfirm(null) }}>✓</button>
                  <button onClick={(e) => { e.stopPropagation(); setDeleteConfirm(null) }}>✕</button>
                </div>
              ) : (
                <button
                  className={styles.deleteBtn}
                  onClick={(e) => { e.stopPropagation(); setDeleteConfirm(c.id) }}
                  title="Excluir"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>

        <div className={styles.sidebarBottom}>
          <div className={styles.userInfo}>
            <div className={styles.avatar}>{(user?.name || 'V')[0].toUpperCase()}</div>
            <div className={styles.userDetails}>
              <span className={styles.userName}>{user?.name || 'Visitante'}</span>
              <span className={styles.userEmail}>{user?.email}</span>
            </div>
            <button className={styles.logoutBtn} onClick={handleLogout} title="Sair">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        </div>
      </aside>

      {/* TOGGLE BUTTON */}
      <button className={styles.toggleSidebar} onClick={() => setSidebarOpen(o => !o)} title="Menu">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* MAIN */}
      <main className={styles.main}>
        {/* EMPTY STATE */}
        {(!activeConv || activeConv.messages.length === 0) && !loading && (
          <div className={styles.emptyState}>
            <div className={styles.emptyLeaf}>
              <svg width="64" height="64" viewBox="0 0 40 40" fill="none">
                <path d="M20 4C20 4 6 10 6 24C6 32 12 36 20 36C28 36 34 32 34 24C34 10 20 4 20 4Z" fill="#0D2B1F" stroke="#1DB954" strokeWidth="1.5" />
                <path d="M20 8V32" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M20 18 L13 24 M20 18 L27 24" stroke="#1DB954" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
              </svg>
            </div>
            <h1 className={styles.emptyTitle}>
              Olá{user?.name && user.name !== 'Visitante' ? `, ${user.name.split(' ')[0]}` : ''}!<br />
              Eu sou a <em>MIA</em> 🌿
            </h1>
            <p className={styles.emptySub}>Como posso ajudar você hoje?</p>
            <div className={styles.suggestionGrid}>
              {SUGGESTIONS.map((s, i) => (
                <button key={i} className={styles.suggestionBtn} onClick={() => send(s.text)}>
                  <span>{s.icon}</span>
                  {s.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* MESSAGES */}
        {activeConv && activeConv.messages.length > 0 && (
          <div className={styles.messages}>
            {activeConv.messages.map((msg, i) => (
              <MessageBubble key={i} message={msg} />
            ))}
            {loading && (
              <div className={styles.typingMsg}>
                <div className={styles.msgAvatar}>
                  <svg width="18" height="18" viewBox="0 0 40 40" fill="none">
                    <path d="M20 4C20 4 6 10 6 24C6 32 12 36 20 36C28 36 34 32 34 24C34 10 20 4 20 4Z" fill="#0D2B1F" stroke="#1DB954" strokeWidth="2" />
                    <path d="M20 8V30" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div className={styles.typingIndicator}>
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}

        {/* INPUT AREA */}
        <div className={styles.inputArea}>
          <div className={styles.inputBox}>
            <textarea
              ref={textareaRef}
              className={styles.textarea}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={keyDown}
              placeholder="Escreva sua mensagem para a MIA..."
              rows={1}
              disabled={loading}
            />
            <button
              className={styles.sendBtn}
              onClick={() => send()}
              disabled={!input.trim() || loading}
              title="Enviar"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
          <p className={styles.inputDisclaimer}>
            MIA AI pode cometer erros. Verifique informações importantes.
          </p>
        </div>
      </main>
    </div>
  )
}
