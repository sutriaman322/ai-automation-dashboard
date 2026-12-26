import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-lg bg-canvas-soft">
          <div
            role="alert"
            className="max-w-[420px] w-full bg-canvas rounded-lg shadow-level-5 p-xl text-center"
          >
            <p className="text-caption font-mono text-body uppercase tracking-[0.08em]">
              Error
            </p>
            <h1 className="mt-xxs text-display-md font-semibold text-ink">
              Something went wrong.
            </h1>
            <p className="mt-sm text-body-sm text-body break-words">
              {this.state.error?.message ?? 'An unexpected error occurred.'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-lg inline-flex items-center h-10 px-md rounded-pill bg-ink text-on-primary text-body-sm font-medium hover:opacity-90 transition-opacity"
            >
              Reload
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
