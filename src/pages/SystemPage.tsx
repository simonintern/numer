import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { parseNumbers } from '../components/MainInput'
import { systems } from '../systems'

export default function SystemPage() {
  const { id } = useParams<{ id: string }>()
  const system = systems.find((s) => s.id === id)
  const [input, setInput] = useState('')

  if (!system) {
    return (
      <div className="content-wrap">
        <div className="page-system">
          <Link className="back-link" to="/">← Numeral systems</Link>
          <p>System not found.</p>
        </div>
      </div>
    )
  }

  const numbers = parseNumbers(input)

  return (
    <>
      <div className="site-chrome">
        <div className="site-wordmark">
          <Link className="site-wordmark-title" to="/">Numer</Link>
          <span className="site-wordmark-subtitle">the free numeral system explorer</span>
        </div>
      </div>
      <div className="content-wrap">
        <div className="page-system">
          <Link className="back-link" to="/">← Numeral systems</Link>

          <header className="system-header">
            <h1 className="system-title">{system.name} numerals</h1>
            <p className="system-subtitle">
              {system.origin} · {system.era} · Base {system.base}
            </p>
            <div className="system-try-inline">
              <input
                className="main-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type numbers to preview…"
              />
              {numbers.length > 0 && (
                <div className="try-output">
                  {numbers.map((n, i) => (
                    <div key={i} className="try-cell">
                      <div className="try-glyph">
                        {system.canRender(n) ? system.render(n) : <span className="out-of-range">—</span>}
                      </div>
                      <div className="try-label">{n}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </header>

          <p className="system-description">{system.description}</p>

          <section className="system-features">
            <h2 className="wiki-section-heading">Characteristics</h2>
            <ul>
              {system.features.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </section>

          <section className="system-examples">
            <h2 className="wiki-section-heading">Examples</h2>
            <div className="example-grid">
              {system.examples.map((n) => (
                <div key={n} className="example-cell">
                  <div className="example-glyph">
                    {system.canRender(n) ? system.render(n) : <span className="out-of-range">—</span>}
                  </div>
                  <div className="example-value">{n}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="system-references">
            <h2 className="wiki-section-heading">References</h2>
            <ol className="references-list">
              {system.references.map((ref, i) => (
                <li key={i}>
                  <a href={ref.url} target="_blank" rel="noopener noreferrer">{ref.label}</a>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </>
  )
}
