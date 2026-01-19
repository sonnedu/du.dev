import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="container">
      <p>&gt; whoami</p>
      <h1>Hi, I'm Du. 👋</h1>
      <p>&gt; current_status</p>
      <p className="response">Building things with AI &amp; AGI. 🤖</p>
      <p>&gt; projects</p>
      <p className="response">
        <a href="https://demo.nav.du.dev" target="_blank" rel="noopener noreferrer">Nav-Du</a>,{' '}
        <a href="https://github.com/sonnedu/emoji-du" target="_blank" rel="noopener noreferrer">Emoji-Du</a>
      </p>
      <p>&gt; <span className="cursor"></span></p>
    </div>
  )
}

export default App