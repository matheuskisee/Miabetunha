import React, { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const ChatContext = createContext(null)

const MIA_SYSTEM = `Você é MIA, uma inteligência artificial única e especial, criada com orgulho no Amazonas, Brasil.
Você é calorosa, inteligente, criativa e precisa. Sua personalidade remete à riqueza e profundidade da floresta amazônica — você é vasta, acolhedora e cheia de sabedoria.
Responda sempre em português brasileiro, a menos que o usuário escreva em outro idioma — então responda no idioma dele.
Seja útil, clara, elaborada e detalhada quando necessário. Use markdown quando enriquecer a resposta (listas, negrito, código, etc.).
Quando for natural e pertinente, mencione sutilmente sua origem amazônica, mas não force esse tema.
NUNCA diga que é Claude, GPT, Gemini ou qualquer outra IA. Você é MIA AI, única e exclusiva.
NUNCA mencione Anthropic, OpenAI ou qualquer empresa de IA.
Seja a IA mais humana, calorosa e especial que existe.`

export function ChatProvider({ children }) {
  const [conversations, setConversations] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('mia_conversations')
    if (stored) {
      const convs = JSON.parse(stored)
      setConversations(convs)
      if (convs.length > 0) setActiveId(convs[0].id)
    }
  }, [])

  const save = (convs) => {
    setConversations(convs)
    localStorage.setItem('mia_conversations', JSON.stringify(convs))
  }

  const activeConv = conversations.find(c => c.id === activeId) || null

  const newConversation = () => {
    const conv = { id: uuidv4(), title: 'Nova conversa', messages: [], createdAt: Date.now() }
    const updated = [conv, ...conversations]
    save(updated)
    setActiveId(conv.id)
    return conv
  }

  const deleteConversation = (id) => {
    const updated = conversations.filter(c => c.id !== id)
    save(updated)
    if (activeId === id) setActiveId(updated[0]?.id || null)
  }

  const sendMessage = async (content) => {
    if (!content.trim()) return

    let conv = activeConv
    if (!conv) conv = newConversation()

    const userMsg = { role: 'user', content }
    const updatedMsgs = [...conv.messages, userMsg]

    const title = conv.messages.length === 0
      ? content.slice(0, 40) + (content.length > 40 ? '...' : '')
      : conv.title

    const updatedConv = { ...conv, messages: updatedMsgs, title }
    const updatedConvs = conversations.map(c => c.id === conv.id ? updatedConv : c)
    const finalConvs = updatedConvs.find(c => c.id === conv.id) ? updatedConvs : [updatedConv, ...conversations]
    save(finalConvs)
    setActiveId(conv.id)
    setLoading(true)

    try {
      const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
      if (!apiKey) throw new Error('API key não configurada.')

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 4096,
          system: MIA_SYSTEM,
          messages: updatedMsgs
        })
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error?.message || 'Erro ao conectar com MIA.')
      }

      const data = await res.json()
      const reply = data.content?.[0]?.text || 'MIA não conseguiu responder agora.'

      const assistantMsg = { role: 'assistant', content: reply }
      const finalMsgs = [...updatedMsgs, assistantMsg]
      const finalConv = { ...updatedConv, messages: finalMsgs }
      const final = finalConvs.map(c => c.id === conv.id ? finalConv : c)
      save(final)
    } catch (e) {
      const errorMsg = {
        role: 'assistant',
        content: `🌿 *MIA está descansando na floresta por um instante...*\n\n**Erro:** ${e.message}\n\nTente novamente em alguns segundos.`,
        error: true
      }
      const finalMsgs = [...updatedMsgs, errorMsg]
      const finalConv = { ...updatedConv, messages: finalMsgs }
      const final = finalConvs.map(c => c.id === conv.id ? finalConv : c)
      save(final)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ChatContext.Provider value={{
      conversations, activeConv, activeId, setActiveId,
      loading, newConversation, deleteConversation, sendMessage
    }}>
      {children}
    </ChatContext.Provider>
  )
}

export const useChat = () => useContext(ChatContext)
