import { useMemo, useState } from 'react'
import {
  Trophy, Grid2X2, Type, LibraryBig, Globe2, Menu, X, Plus,
  Users, Copy, Shuffle, ChevronRight, Clock3, Sparkles, Gamepad2
} from 'lucide-react'

const navItems = [
  { id: 'home', label: 'Home', icon: Grid2X2 },
  { id: 'tournaments', label: 'Tournament Manager', icon: Trophy },
  { id: 'bingo', label: 'Bingo Patterns', icon: Grid2X2 },
  { id: 'bio', label: 'Bio Studio', icon: Type },
  { id: 'games', label: 'Game Library', icon: LibraryBig },
  { id: 'clock', label: 'World Clock', icon: Globe2 },
]

function App() {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [format, setFormat] = useState('1v1')
  const [playersText, setPlayersText] = useState('')
  const [matches, setMatches] = useState([])
  const [notice, setNotice] = useState('')

  const players = useMemo(() => playersText.split(/\n|,/).map(x => x.trim()).filter(Boolean), [playersText])

  function generateMatches() {
    const unique = [...new Set(players)]
    if (unique.length < 2) {
      setNotice('Add at least 2 different player usernames first.')
      setMatches([])
      return
    }
    if (format === '2v2' && unique.length < 4) {
      setNotice('For 2v2, add at least 4 players.')
      setMatches([])
      return
    }
    const shuffled = [...unique].sort(() => Math.random() - 0.5)
    const result = []
    if (format === '1v1') {
      for (let i = 0; i < shuffled.length; i += 2) {
        result.push({ left: shuffled[i], right: shuffled[i + 1] || 'BYE' })
      }
    } else {
      for (let i = 0; i < shuffled.length; i += 4) {
        result.push({
          left: [shuffled[i], shuffled[i + 1]].filter(Boolean).join(' + ') || 'BYE',
          right: [shuffled[i + 2], shuffled[i + 3]].filter(Boolean).join(' + ') || 'BYE'
        })
      }
    }
    setMatches(result)
    setNotice(`Generated ${result.length} ${format} matchup${result.length === 1 ? '' : 's'}.`)
  }

  function copyMatches() {
    const text = matches.map((m, i) => `Match ${i + 1}: ${m.left} vs ${m.right}`).join('\n')
    if (!text) return setNotice('Generate matchups first.')
    navigator.clipboard?.writeText(text)
    setNotice('Matchups copied (if clipboard permission is available).')
  }

  const activeLabel = navItems.find(x => x.id === active)?.label
  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand"><div className="brand-mark">JX</div><div><b>JadugarX</b><small>GAMING COMMUNITY HUB</small></div></div>
        <div className="nav-caption">WORKSPACE</div>
        <nav>
          {navItems.map(item => {
            const Icon = item.icon
            return <button key={item.id} className={`nav-item ${active === item.id ? 'active' : ''}`} onClick={() => { setActive(item.id); setMenuOpen(false) }}>
              <Icon size={18}/><span>{item.label}</span>{active === item.id && <ChevronRight size={16} className="nav-arrow"/>}
            </button>
          })}
        </nav>
        <div className="sidebar-bottom"><div className="status-dot"/> More community tools coming soon</div>
      </aside>

      {menuOpen && <button className="scrim" onClick={() => setMenuOpen(false)} aria-label="Close menu"/>}
      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">{menuOpen ? <X/> : <Menu/>}</button>
          <div className="crumb">Workspace <span>/</span> <b>{activeLabel}</b></div>
          <div className="top-right"><span className="online-dot"/> Community tools</div>
        </header>

        {active === 'home' && <section className="page">
          <div className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><Sparkles size={14}/> YOUR GAMING COMMUNITY HUB</div>
              <h1>Play. Compete.<br/><em>Make your mark.</em></h1>
              <p>Everything your gaming community needs, in one place. Create tournaments, manage matchups and use handy community tools.</p>
              <button className="primary-button" onClick={() => setActive('tournaments')}>Explore Tournament Manager <ChevronRight size={17}/></button>
            </div>
            <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="trophy-emoji">🏆</div><div className="float-tag tag-one">1v1 MATCHUPS</div><div className="float-tag tag-two">2v2 TEAMS</div></div>
          </div>
          <div className="section-heading"><div><div className="eyebrow">EXPLORE JADUGARX</div><h2>Community tools</h2></div><span className="muted">More tools are on the way</span></div>
          <div className="tool-grid">
            {navItems.slice(1).map((item, i) => { const Icon = item.icon; return <button className="tool-card" key={item.id} onClick={() => setActive(item.id)}><div className="tool-icon"><Icon size={21}/></div><h3>{item.label}</h3><p>{['Create tournaments and generate random matchups.','Find and copy your saved letter patterns.','Make stylish gaming profiles and bios.','Browse games and their community rules.','Convert GMT tournament times to local time.'][i]}</p><span className="card-link">Open tool <ChevronRight size={15}/></span></button> })}
          </div>
        </section>}

        {active === 'tournaments' && <section className="page">
          <div className="page-title-row"><div><div className="eyebrow">COMPETE YOUR WAY</div><h1>Tournament Manager</h1><p className="muted">Create random matchups for your community.</p></div><div className="title-icon"><Trophy/></div></div>
          <div className="content-card">
            <div className="card-heading"><div><h2>Create matchups</h2><p>Choose a format and add player usernames.</p></div><span className="step-pill">QUICK SETUP</span></div>
            <label className="field-label">Tournament format</label>
            <div className="format-toggle"><button className={format === '1v1' ? 'selected' : ''} onClick={() => {setFormat('1v1');setMatches([])}}>1v1 <small>Solo players</small></button><button className={format === '2v2' ? 'selected' : ''} onClick={() => {setFormat('2v2');setMatches([])}}>2v2 <small>Teams of two</small></button></div>
            <label className="field-label" htmlFor="players">Player usernames</label>
            <textarea id="players" value={playersText} onChange={e => setPlayersText(e.target.value)} placeholder={'Enter one username per line\nPlayerOne\nPlayerTwo\nPlayerThree'} rows="7"/>
            <div className="field-hint"><Users size={14}/> {players.length} usernames entered · Duplicate names are ignored</div>
            <div className="action-row"><button className="primary-button" onClick={generateMatches}><Shuffle size={16}/> Generate random matchups</button><button className="secondary-button" onClick={() => {setPlayersText('');setMatches([]);setNotice('')}}>Clear</button></div>
            {notice && <div className="notice">{notice}</div>}
          </div>
          {matches.length > 0 && <div className="content-card results-card"><div className="card-heading"><div><h2>Generated matchups</h2><p>{format} · {matches.length} matchups</p></div><button className="secondary-button" onClick={copyMatches}><Copy size={15}/> Copy all</button></div><div className="match-list">{matches.map((m,i)=><div className="match-row" key={i}><span className="match-number">MATCH {String(i+1).padStart(2,'0')}</span><b>{m.left}</b><span className="versus">VS</span><b>{m.right}</b></div>)}</div></div>}
        </section>}

        {active !== 'home' && active !== 'tournaments' && <section className="page">
          <div className="page-title-row"><div><div className="eyebrow">JADUGARX TOOLS</div><h1>{activeLabel}</h1><p className="muted">This section is planned for the next development stage.</p></div><div className="title-icon">{active === 'clock' ? <Globe2/> : active === 'bio' ? <Type/> : active === 'games' ? <Gamepad2/> : <Grid2X2/>}</div></div>
          <div className="coming-card"><div className="coming-icon"><Sparkles size={25}/></div><h2>Coming soon</h2><p>We are building this tool for the JadugarX community. Your patterns, game rules and design preferences will be added in the next stages.</p><button className="secondary-button" onClick={() => setActive('home')}>Back to dashboard</button></div>
        </section>}
        <footer>© 2026 JadugarX <span>Built for gaming communities</span></footer>
      </main>
    </div>
  )
}

export default App