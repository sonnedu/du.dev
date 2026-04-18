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
        <a href="https://nav.du.dev" target="_blank" rel="noopener noreferrer">Nav-Du</a>,{' '}
        <a href="https://emoji.du.dev" target="_blank" rel="noopener noreferrer">Emoji-Du</a>,{' '}
        <a href="https://file.du.dev" target="_blank" rel="noopener noreferrer">File-Du</a>,{' '}
        <a href="https://ip.dubin.cc" target="_blank" rel="noopener noreferrer">IP-Du</a>
      </p>
      <p>&gt; <span className="cursor"></span></p>
    </div>
  )
}

export default App