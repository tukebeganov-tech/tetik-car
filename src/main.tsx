import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

type BoundaryState = { error: Error | null }

class AppErrorBoundary extends React.Component<React.PropsWithChildren, BoundaryState> {
  state: BoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[TETIK.CAR render error]', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <main className="app-fatal" role="alert">
          <section className="app-fatal-card">
            <div className="app-fatal-mark">T</div>
            <h1>TETIK.CAR</h1>
            <h2>Тиркеме жүктөлбөй калды</h2>
            <p>Экранды жаңыртып көрүңүз. Ката кайталанса, төмөнкү маалыматты колдоо кызматына жөнөтүңүз.</p>
            <pre>{this.state.error.message || 'Белгисиз ката'}</pre>
            <button onClick={() => window.location.reload()}>Кайра жүктөө</button>
          </section>
        </main>
      )
    }
    return this.props.children
  }
}

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('TETIK.CAR: #root элемент табылган жок')

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>,
)
