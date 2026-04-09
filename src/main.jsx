import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'

// 模擬數據
const mockLines = [
  { id: 1, name: '裝配線 A', balanceRate: 78.5, upph: 120, status: 'active' },
  { id: 2, name: '包裝線 B', balanceRate: 92.1, upph: 180, status: 'active' },
  { id: 3, name: '測試線 C', balanceRate: 65.3, upph: 95, status: 'active' },
]

function App() {
  const [page, setPage] = useState('home')
  const [lines, setLines] = useState(mockLines)

  return (
    <div className="container">
      <h1>🏭 生產工站分析系統</h1>
      
      <nav className="nav">
        <button className={`nav-btn ${page === 'home' ? 'active' : ''}`} onClick={() => setPage('home')}>首頁</button>
        <button className={`nav-btn ${page === 'lines' ? 'active' : ''}`} onClick={() => setPage('lines')}>產線管理</button>
        <button className={`nav-btn ${page === 'analysis' ? 'active' : ''}`} onClick={() => setPage('analysis')}>平衡分析</button>
      </nav>

      {page === 'home' && <HomePage lines={lines} />}
      {page === 'lines' && <LinesPage lines={lines} setLines={setLines} />}
      {page === 'analysis' && <AnalysisPage lines={lines} />}
    </div>
  )
}

function HomePage({ lines }) {
  const avgBalance = (lines.reduce((a, b) => a + b.balanceRate, 0) / lines.length).toFixed(1)
  const avgUpph = Math.round(lines.reduce((a, b) => a + b.upph, 0) / lines.length)

  return (
    <div>
      <div className="grid">
        <div className="card">
          <div className="stat">
            <div className="stat-value">{avgBalance}%</div>
            <div className="stat-label">平均平衡率</div>
          </div>
        </div>
        <div className="card">
          <div className="stat">
            <div className="stat-value">{avgUpph}</div>
            <div className="stat-label">平均 UPPH</div>
          </div>
        </div>
        <div className="card">
          <div className="stat">
            <div className="stat-value">{lines.length}</div>
            <div className="stat-label">產線數量</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '1rem' }}>
        <h2>📊 產線平衡率</h2>
        {lines.map(line => (
          <div key={line.id} style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>{line.name}</span>
              <span>{line.balanceRate}%</span>
            </div>
            <div style={{ background: '#0f172a', height: '8px', borderRadius: '4px' }}>
              <div style={{ 
                background: line.balanceRate >= 85 ? '#4ade80' : line.balanceRate >= 70 ? '#fbbf24' : '#f87171',
                height: '100%', 
                width: `${line.balanceRate}%`, 
                borderRadius: '4px',
                transition: 'width 0.3s'
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function LinesPage({ lines, setLines }) {
  const [newLine, setNewLine] = useState({ name: '', targetCycleTime: '' })

  const addLine = () => {
    if (!newLine.name) return alert('請輸入產線名稱')
    const id = Math.max(...lines.map(l => l.id)) + 1
    setLines([...lines, { ...newLine, id, balanceRate: 0, upph: 0, status: 'active' }])
    setNewLine({ name: '', targetCycleTime: '' })
  }

  return (
    <div>
      <div className="card">
        <h2>➕ 新增產線</h2>
        <div className="form-group">
          <label>產線名稱</label>
          <input 
            value={newLine.name} 
            onChange={e => setNewLine({...newLine, name: e.target.value})}
            placeholder="例如：裝配線 A"
          />
        </div>
        <div className="form-group">
          <label>目標週期時間 (秒)</label>
          <input 
            type="number"
            value={newLine.targetCycleTime} 
            onChange={e => setNewLine({...newLine, targetCycleTime: e.target.value})}
            placeholder="例如：60"
          />
        </div>
        <button className="btn" onClick={addLine}>新增產線</button>
      </div>

      <div className="card">
        <h2>📋 產線列表</h2>
        <table>
          <thead>
            <tr>
              <th>名稱</th>
              <th>平衡率</th>
              <th>UPPH</th>
              <th>狀態</th>
            </tr>
          </thead>
          <tbody>
            {lines.map(line => (
              <tr key={line.id}>
                <td>{line.name}</td>
                <td>{line.balanceRate}%</td>
                <td>{line.upph}</td>
                <td>
                  <span className={`badge ${line.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                    {line.status === 'active' ? '運作中' : '停用'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function AnalysisPage({ lines }) {
  return (
    <div>
      <div className="card">
        <h2>⚠️ 功能開發中</h2>
        <p>平衡分析功能即將推出...</p>
        <p style={{ marginTop: '1rem', color: '#94a3b8' }}>
          敬請期待！
        </p>
      </div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
