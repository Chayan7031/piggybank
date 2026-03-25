import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [balance, setBalance] = useState(0.00)
  const [history, setHistory] = useState([
    { type: 'Initial Deposit', amount: '+10.00 XLM', date: 'Just now', typeClass: 'plus' },
    { type: 'Contract Init', amount: 'Success', date: '2 minutes ago', typeClass: '' }
  ])
  const [isProcessing, setIsProcessing] = useState(false)

  const contractId = "CAFGWGIKWQNCLEMJPJ2FD44QYR7E3TCDBX63J6NQKXOKXNE7TKJK7JKS"

  const handleDeposit = () => {
    const amount = prompt("Enter amount of XLM to deposit:", "10.0")
    if (amount && !isNaN(amount)) {
      setIsProcessing(true)
      setTimeout(() => {
        const val = parseFloat(amount)
        setBalance(prev => prev + val)
        addTransaction("Deposit", `+${val.toFixed(2)} XLM`, "plus")
        setIsProcessing(false)
      }, 1500)
    }
  }

  const handleWithdraw = () => {
    if (balance <= 0) {
      alert("Your piggybank is currently empty.")
      return
    }
    setIsProcessing(true)
    setTimeout(() => {
      addTransaction("Withdraw", `-${balance.toFixed(2)} XLM`, "minus")
      setBalance(0.00)
      setIsProcessing(false)
    }, 2000)
  }

  const addTransaction = (type, amount, typeClass) => {
    setHistory(prev => [{ type, amount, date: 'Just now', typeClass }, ...prev])
  }

  return (
    <div className="app-wrapper">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <div className="dashboard-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon">🐷</div>
            <h1>Piggybank</h1>
          </div>

          <div className="savings-card">
            <p className="label">Balance Available</p>
            <div className="amount">{balance.toFixed(2)}</div>
            <p className="currency">XLM (Native Asset)</p>
          </div>

          <div className="stats">
            <div className="stat-item">
              <p className="stat-val">1000</p>
              <p className="stat-label">Unlock Height</p>
            </div>
            <div className="stat-item">
              <p className="stat-val">Active</p>
              <p className="stat-label">Status</p>
            </div>
          </div>

          <div className="contract-info">
            <p className="label">Contract ID</p>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', wordBreak: 'break-all', background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '10px' }}>
              {contractId}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <section className="hero-section">
            <img src={heroImg} alt="Futuristic Piggybank" className="floating" />
            <div className="hero-overlay">
              <h2 style={{ fontSize: '28px', fontWeight: '800' }}>Precision Saving</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Secured by Soroban Smart Contracts</p>
            </div>
          </section>

          <section className="actions">
            <div className="action-card">
              <h3>Secure Lock</h3>
              <p>Deposit XLM to lock them until the specified ledger height or time.</p>
              <button 
                className="btn" 
                onClick={handleDeposit}
                disabled={isProcessing}
              >
                {isProcessing ? "Processing..." : "Deposit Funds"}
              </button>
            </div>
            <div className="action-card">
              <h3>Break Piggy</h3>
              <p>Withdraw all your saved assets once the unlocking conditions are met.</p>
              <button 
                className="btn btn-ghost" 
                onClick={handleWithdraw}
                disabled={isProcessing}
              >
                {isProcessing ? "Withdrawing..." : "Withdraw"}
              </button>
            </div>
          </section>

          <section className="history">
            <h4>Recent Activity</h4>
            <div className="history-list">
              {history.map((item, index) => (
                <div key={index} className="history-item">
                  <div>
                    <p className="tx-type">{item.type}</p>
                    <p className="tx-date">{item.date}</p>
                  </div>
                  <p className={`tx-amount ${item.typeClass}`}>{item.amount}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
