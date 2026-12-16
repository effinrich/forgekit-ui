/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, type ErrorInfo, type ReactNode } from "react"
import {
  fallbackStyles,
  titleStyles,
  messageStyles,
  resetButtonStyles
} from "./error-boundary-styles"

type ErrorBoundaryProps = {
  children: ReactNode
  /** Optional custom UI when an error is caught. */
  fallback?: ReactNode
}

type ErrorBoundaryState = {
  error: Error | null
}

/**
 * Catches render and lazy-chunk failures for the docs route outlet.
 * Keeps the shell (nav/sidebar) visible when a view fails.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error("Docs view failed to render", error, errorInfo)
  }

  private handleReset = (): void => {
    this.setState({ error: null })
  }

  render(): ReactNode {
    const { error } = this.state
    const { children, fallback } = this.props

    if (error) {
      if (fallback) {
        return fallback
      }

      return (
        <div className={fallbackStyles} role="alert">
          <p className={titleStyles}>Something went wrong</p>
          <p className={messageStyles}>
            This page failed to load. You can try again without leaving the docs shell.
          </p>
          <button type="button" onClick={this.handleReset} className={resetButtonStyles}>
            Try again
          </button>
        </div>
      )
    }

    return children
  }
}
