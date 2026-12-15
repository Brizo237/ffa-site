import { Component, type ReactNode } from 'react';

/** Shows a friendly screen instead of a blank page if anything unexpected goes wrong. */
export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: unknown) { console.error('App error', error); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center' }}>
        <div className="panel-hi" style={{ maxWidth: 420, padding: 28 }}>
          <img src="/logo.png" alt="" width={72} height={72} style={{ margin: '0 auto' }} />
          <h1 style={{ fontSize: 24, marginTop: 14 }}>Something went wrong</h1>
          <p className="muted" style={{ marginTop: 8, fontSize: 14 }}>Please reload the page. If it keeps happening, update your browser or open the site in Chrome.</p>
          <button className="btn primary" style={{ marginTop: 18 }} onClick={() => window.location.reload()}>Reload</button>
        </div>
      </div>
    );
  }
}
