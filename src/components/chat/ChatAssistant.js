import { useEffect, useRef, useState } from 'react'
import { getDemoResponse } from './demoResponder'
import styles from '@/styles/Chat.module.css'

export default function ChatAssistant() {
  const [open, setOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', text: 'Hello, I’m ECONOVA — Mpho’s Economics & Data Assistant. I’m a demo right now, but you can ask about Mpho’s background, skills or experience.' }])
  const endRef = useRef(null)

  useEffect(() => {
    function openChat() { setOpen(true); setMinimized(false) }
    document.addEventListener('open-econova', openChat)
    return () => document.removeEventListener('open-econova', openChat)
  }, [])

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing, open])

  function send(event) {
    event.preventDefault()
    const message = input.trim()
    if (!message || typing) return
    setMessages(current => [...current, { role: 'user', text: message }])
    setInput('')
    setTyping(true)
    window.setTimeout(() => {
      setMessages(current => [...current, { role: 'assistant', text: getDemoResponse(message) }])
      setTyping(false)
    }, 650)
  }

  if (!open || minimized) return <button className={styles.launcher} aria-label="Open ECONOVA chat" onClick={() => { setOpen(true); setMinimized(false) }}><span className={styles.onlineDot} /> ECONOVA <span aria-hidden="true">↗</span></button>

  return <section className={styles.chat} aria-label="ECONOVA chat">
    <div className={styles.chatHeader}><div className={styles.botMark}>E</div><div className={styles.chatTitle}><strong>ECONOVA</strong><small>Mpho&apos;s Economics &amp; Data Assistant</small></div><button aria-label="Minimise chat" onClick={() => setMinimized(true)}>−</button><button aria-label="Close chat" onClick={() => { setOpen(false); setMinimized(false) }}>×</button></div>
    <div className={styles.demoNotice}>DEMO MODE <span>No AI model connected</span></div>
    <div className={styles.messages} aria-live="polite">{messages.map((message, index) => <div key={`${index}-${message.role}`} className={`${styles.bubble} ${message.role === 'user' ? styles.userBubble : styles.assistantBubble}`}>{message.text}</div>)}{typing && <div className={`${styles.bubble} ${styles.assistantBubble} ${styles.typing}`} aria-label="ECONOVA is typing"><i /><i /><i /></div>}<div ref={endRef} /></div>
    <form className={styles.composer} onSubmit={send}><input value={input} onChange={event => setInput(event.target.value)} placeholder="Ask about Mpho…" aria-label="Your message" /><button type="submit" aria-label="Send message" disabled={!input.trim() || typing}>↑</button></form>
  </section>
}
