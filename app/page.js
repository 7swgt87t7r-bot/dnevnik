'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [notes, setNotes] = useState([])
  const [text, setText] = useState('')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('dnevnik_notes')
    if (saved) setNotes(JSON.parse(saved))
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) localStorage.setItem('dnevnik_notes', JSON.stringify(notes))
  }, [notes, loaded])

  const addNote = () => {
    if (!text.trim()) return
    const note = {
      id: Date.now(),
      text: text.trim(),
      date: new Date().toLocaleString('ru-RU', { 
        day: 'numeric', month: 'long', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      })
    }
    setNotes(prev => [note, ...prev])
    setText('')
  }

  const deleteNote = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id))
  }

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '20px', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', fontSize: 24, marginBottom: 30, opacity: 0.7 }}>
        📔 Мой дневник
      </h1>

      <div style={{ display: 'flex', gap: 10, marginBottom: 30 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addNote()}
          placeholder="Что сегодня произошло?"
          style={{
            flex: 1, padding: '14px 18px', borderRadius: 25, border: 'none',
            background: '#1c1c1e', color: '#fff', fontSize: 16, outline: 'none'
          }}
        />
        <button
          onClick={addNote}
          style={{
            padding: '14px 24px', borderRadius: 25, border: 'none',
            background: '#2ea6ff', color: '#fff', fontSize: 16, fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          →
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {notes.map((note, i) => (
          <div
            key={note.id}
            style={{
              background: '#1c1c1e', padding: '16px 20px', borderRadius: 16,
              animation: `fadeIn 0.3s ease ${i * 0.05}s both`,
              position: 'relative'
            }}
          >
            <p style={{ margin: '0 0 8px 0', fontSize: 15, lineHeight: 1.5 }}>{note.text}</p>
            <span style={{ fontSize: 12, opacity: 0.4 }}>{note.date}</span>
            <button
              onClick={() => deleteNote(note.id)}
              style={{
                position: 'absolute', top: 12, right: 16,
                background: 'none', border: 'none', color: '#ff3b30',
                fontSize: 14, cursor: 'pointer', opacity: 0.6
              }}
            >
              ✕
            </button>
          </div>
        ))}
        {notes.length === 0 && (
          <p style={{ textAlign: 'center', opacity: 0.3, marginTop: 60, fontSize: 15 }}>
            Записей пока нет. Напиши что-нибудь :)
          </p>
        )}
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
