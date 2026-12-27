import { Component } from 'react'
import { BUTTON_PRIMARY, EYEBROW, GLASS_DIALOG } from './ui/styles.js'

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
        /* min-h-dvh, matching AppShell and Sidebar. 100vh is the LARGEST
           viewport on iOS Safari, so a screen-height error card would sit
           partly below the visible area while the URL bar is showing.
           GLASS_DIALOG, matching Modal: this is an overlay-style surface, and
           a flat opaque card would break the frost tier the rest of the app
           uses. */
        <div className="min-h-dvh flex items-center justify-center p-lg bg-canvas-soft">
          <div
            role="alert"
            className={`${GLASS_DIALOG} max-w-[420px] w-full rounded-lg shadow-level-5 p-xl text-center`}
          >
            <p className={EYEBROW}>Error</p>
            <h1 className="mt-xxs text-display-md font-semibold text-ink">
              Something went wrong.
            </h1>
            <p className="mt-sm text-body-sm text-body break-words">
              {this.state.error?.message ?? 'An unexpected error occurred.'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className={`${BUTTON_PRIMARY} mt-lg inline-flex items-center`}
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
