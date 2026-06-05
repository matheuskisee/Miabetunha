import React from 'react'
import styles from './MessageBubble.module.css'

// Simple markdown renderer (bold, italic, code, inline code, lists)
function renderMarkdown(text) {
  const lines = text.split('\n')
  const elements = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    // Code block
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim()
      const codeLines = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      elements.push(
        <div key={i} className={styles.codeBlock}>
          {lang && <div className={styles.codeLang}>{lang}</div>}
          <pre><code>{codeLines.join('\n')}</code></pre>
        </div>
      )
      i++
      continue
    }

    // Heading
    if (line.startsWith('### ')) {
      elements.push(<h4 key={i} className={styles.h4}>{inlineFormat(line.slice(4))}</h4>)
      i++; continue
    }
    if (line.startsWith('## ')) {
      elements.push(<h3 key={i} className={styles.h3}>{inlineFormat(line.slice(3))}</h3>)
      i++; continue
    }
    if (line.startsWith('# ')) {
      elements.push(<h2 key={i} className={styles.h2}>{inlineFormat(line.slice(2))}</h2>)
      i++; continue
    }

    // Unordered list
    if (line.match(/^[-*+] /)) {
      const items = []
      while (i < lines.length && lines[i].match(/^[-*+] /)) {
        items.push(<li key={i}>{inlineFormat(lines[i].slice(2))}</li>)
        i++
      }
      elements.push(<ul key={`ul-${i}`} className={styles.ul}>{items}</ul>)
      continue
    }

    // Ordered list
    if (line.match(/^\d+\. /)) {
      const items = []
      while (i < lines.length && lines[i].match(/^\d+\. /)) {
        items.push(<li key={i}>{inlineFormat(lines[i].replace(/^\d+\. /, ''))}</li>)
        i++
      }
      elements.push(<ol key={`ol-${i}`} className={styles.ol}>{items}</ol>)
      continue
    }

    // Blockquote
    if (line.startsWith('> ')) {
      elements.push(
        <blockquote key={i} className={styles.blockquote}>{inlineFormat(line.slice(2))}</blockquote>
      )
      i++; continue
    }

    // Horizontal rule
    if (line.match(/^---+$/)) {
      elements.push(<hr key={i} className={styles.hr} />)
      i++; continue
    }

    // Empty line
    if (line.trim() === '') {
      elements.push(<br key={i} />)
      i++; continue
    }

    // Paragraph
    elements.push(<p key={i} className={styles.p}>{inlineFormat(line)}</p>)
    i++
  }

  return elements
}

function inlineFormat(text) {
  // Process inline markdown: bold, italic, inline code
  const parts = []
  let remaining = text
  let key = 0

  while (remaining.length > 0) {
    // Bold **text**
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/)
    // Italic *text*
    const italicMatch = remaining.match(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/)
    // Inline code `text`
    const codeMatch = remaining.match(/`(.+?)`/)

    const matches = [
      boldMatch && { idx: boldMatch.index, len: boldMatch[0].length, type: 'bold', content: boldMatch[1] },
      italicMatch && { idx: italicMatch.index, len: italicMatch[0].length, type: 'italic', content: italicMatch[1] },
      codeMatch && { idx: codeMatch.index, len: codeMatch[0].length, type: 'code', content: codeMatch[1] },
    ].filter(Boolean)

    if (matches.length === 0) {
      parts.push(remaining)
      break
    }

    matches.sort((a, b) => a.idx - b.idx)
    const first = matches[0]

    if (first.idx > 0) parts.push(remaining.slice(0, first.idx))

    if (first.type === 'bold') parts.push(<strong key={key++}>{first.content}</strong>)
    else if (first.type === 'italic') parts.push(<em key={key++}>{first.content}</em>)
    else if (first.type === 'code') parts.push(<code key={key++} className={styles.inlineCode}>{first.content}</code>)

    remaining = remaining.slice(first.idx + first.len)
  }

  return parts.length === 1 && typeof parts[0] === 'string' ? parts[0] : parts
}

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user'

  return (
    <div className={`${styles.wrap} ${isUser ? styles.userWrap : styles.aiWrap}`}>
      {!isUser && (
        <div className={styles.avatar}>
          <svg width="18" height="18" viewBox="0 0 40 40" fill="none">
            <path d="M20 4C20 4 6 10 6 24C6 32 12 36 20 36C28 36 34 32 34 24C34 10 20 4 20 4Z"
              fill="#0D2B1F" stroke="#1DB954" strokeWidth="2" />
            <path d="M20 8V30" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M20 18 L14 24 M20 18 L26 24" stroke="#1DB954" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
          </svg>
        </div>
      )}
      <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.aiBubble}`}>
        {isUser
          ? <p className={styles.userText}>{message.content}</p>
          : <div className={styles.aiContent}>{renderMarkdown(message.content)}</div>
        }
      </div>
    </div>
  )
}
