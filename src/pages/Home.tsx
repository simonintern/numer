import { useState } from 'react'
import { Link } from 'react-router-dom'
import MainInput, { parseNumbers } from '../components/MainInput'
import SystemRow from '../components/SystemRow'
import { systems } from '../systems'

export default function Home() {
  const [input, setInput] = useState('')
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
        <div className="page-home">
          <h1 className="page-title">Numeral systems</h1>
          <p className="page-lead">
            A <strong>numeral system</strong> is a writing system for expressing numbers.
            Type one or more integers below — separated by spaces or commas — to preview how
            each system renders them. Click a system name to learn more.
          </p>
          <MainInput value={input} onChange={setInput} />
          <div className="system-list">
            {systems.map((sys) => (
              <SystemRow key={sys.id} system={sys} numbers={numbers} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
