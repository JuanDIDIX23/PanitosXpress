import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Límite de error global: evita que un fallo de render deje la pantalla en
 * blanco y ofrece una recuperación amable.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary]', error, info);
    }
  }

  private handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-cream px-6 text-center">
          <p className="font-display text-5xl font-extrabold text-primary-900">¡Ups!</p>
          <p className="max-w-md text-ink-soft">
            Algo no salió como esperábamos. Por favor recarga la página o vuelve al inicio.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-full bg-primary px-7 py-3 font-display text-sm font-semibold text-white shadow-card transition-colors hover:bg-primary-700"
          >
            Volver al inicio
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
